const escpos = require('escpos');
escpos.Network = require('escpos-network');

const imprimirCocina = (pedido) => {
  const device = new escpos.Network('192.168.1.50', 9100);
  const printer = new escpos.Printer(device);

  device.open(() => {
    printer
      .align('ct')
      .text('*** COCINA ***')
      .text('Mesa: ' + pedido.mesa)
      .text('----------------------')
      .align('lt');

    pedido.items
      .filter(p => p.tipo === 'PLATO')
      .forEach(p => {
        printer.text(`${p.cantidad} x ${p.nombre}`);
      });

    printer
      .text('----------------------')
      .cut()
      .close();
  });
};

const imprimirBar = (pedido) => {
  const device = new escpos.Network('192.168.1.51', 9100);
  const printer = new escpos.Printer(device);

  device.open(() => {
    printer
      .align('ct')
      .text('*** BAR ***')
      .text('Mesa: ' + pedido.mesa)
      .text('----------------------')
      .align('lt');

    pedido.items
      .filter(p => p.tipo === 'BEBIDA')
      .forEach(p => {
        printer.text(`${p.cantidad} x ${p.nombre}`);
      });

    printer
      .text('----------------------')
      .cut()
      .close();
  });
};

module.exports = { imprimirCocina, imprimirBar };
