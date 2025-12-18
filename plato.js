const db = require('../config/db');

exports.listarPorSeccion = (id_seccion) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM platos WHERE id_seccion = ?',
      [id_seccion],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};
