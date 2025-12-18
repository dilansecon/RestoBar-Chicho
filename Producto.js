const db = require('../config/db');

exports.listarPorSeccion = (id_seccion) => {
  return new Promise((resolve, reject) => {
    db.query(`
      SELECT p.id_producto, p.nombre, p.precio
      FROM producto p
      JOIN platos pl ON p.id_plato = pl.id_platos
      WHERE p.tipo = 'PLATO' AND pl.id_seccion = ?
    `, [id_seccion], (err, rows) => {
      if(err) reject(err);
      else resolve(rows);
    });
  });
};

exports.listarPorCategoria = (id_categoria) => {
  return new Promise((resolve, reject) => {
    db.query(`
      SELECT p.id_producto, p.nombre, p.precio
      FROM producto p
      JOIN bebidas b ON p.id_bebida = b.id_bebidas
      WHERE p.tipo = 'BEBIDA' AND b.id_categoria = ?
    `, [id_categoria], (err, rows) => {
      if(err) reject(err);
      else resolve(rows);
    });
  });
};
