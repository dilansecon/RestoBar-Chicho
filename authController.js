const db = require('../config/db');

/* ===== LOGIN ===== */
exports.login = (req, res) => {
  const { usuario, password } = req.body;

  db.query(
    'SELECT * FROM usuario WHERE usuario = ?',
    [usuario],
    (err, rows) => {
      if (err) return res.send('Error DB');

      if (!rows.length) {
        return res.render('login', { error: 'Usuario no existe' });
      }

      if (rows[0].password !== password) {
        return res.render('login', { error: 'Contraseña incorrecta' });
      }

      req.session.user = {
        id: rows[0].id_usuario,
        rol: rows[0].rol,
        nombre: rows[0].usuario
      };

      // 🔀 REDIRECCIÓN POR ROL
      if (rows[0].rol === 'ADMIN') {
        return res.redirect('/reportes');
      }

      if (rows[0].rol === 'MESERO') {
        return res.redirect('/mesero/menu');
      }

      res.redirect('/login');
    }
  );
};

/* ===== MIDDLEWARES ===== */

exports.soloAdmin = (req, res, next) => {
  if (!req.session.user || req.session.user.rol !== 'ADMIN') {
    return res.redirect('/login');
  }
  next();
};

exports.soloMesero = (req, res, next) => {
  if (!req.session.user || req.session.user.rol !== 'MESERO') {
    return res.redirect('/login');
  }
  next();
};
