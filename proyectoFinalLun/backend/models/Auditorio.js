const db = require('../config/database');

class Auditorio {
  static getAll() {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM auditorios', (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static getById(id) {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM auditorios WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  }
}

module.exports = Auditorio;