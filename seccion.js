const db = require('../config/db');

exports.listar = () => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM seccion',
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};
