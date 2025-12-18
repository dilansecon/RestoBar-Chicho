const Seccion = require('../models/seccion');
const Categoria = require('../models/categoria');

exports.pos = async (req, res) => {
  const secciones = await Seccion.listar();
  const categorias = await Categoria.listar();

  res.render('pos/index', {
    secciones,
    categorias,
    usuario: req.session.user
  });
};
