const db = require('../config/db');

exports.listar = () => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM categoria',
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};
