const db = require('../config/db');

exports.listarPorCategoria = (id_categoria) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM bebidas WHERE id_categoria = ?',
      [id_categoria],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};
