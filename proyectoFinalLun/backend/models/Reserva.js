const db = require('../config/database');

class Reserva {
  static getAll() {
    return new Promise((resolve, reject) => {
      db.query(`
        SELECT r.*, a.nombre as auditorio_nombre 
        FROM reservas r 
        JOIN auditorios a ON r.auditorio_id = a.id
        ORDER BY r.fecha_reserva, r.hora_inicio
      `, (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static create(reservaData) {
    return new Promise((resolve, reject) => {
      const { auditorio_id, fecha_reserva, hora_inicio, hora_fin, solicitante, descripcion } = reservaData;
      
      db.query(
        'INSERT INTO reservas (auditorio_id, fecha_reserva, hora_inicio, hora_fin, solicitante, descripcion) VALUES (?, ?, ?, ?, ?, ?)',
        [auditorio_id, fecha_reserva, hora_inicio, hora_fin, solicitante, descripcion],
        (err, results) => {
          if (err) reject(err);
          resolve(results);
        }
      );
    });
  }

  static checkDisponibilidad(auditorio_id, fecha, hora_inicio, hora_fin, reserva_id = null) {
    return new Promise((resolve, reject) => {
      let query = `
        SELECT COUNT(*) as count 
        FROM reservas 
        WHERE auditorio_id = ? 
        AND fecha_reserva = ? 
        AND (
          (hora_inicio BETWEEN ? AND ?) 
          OR (hora_fin BETWEEN ? AND ?)
          OR (? BETWEEN hora_inicio AND hora_fin)
          OR (? BETWEEN hora_inicio AND hora_fin)
        )
      `;
      
      let params = [auditorio_id, fecha, hora_inicio, hora_fin, hora_inicio, hora_fin, hora_inicio, hora_fin];

      if (reserva_id) {
        query += ' AND id != ?';
        params.push(reserva_id);
      }

      db.query(query, params, (err, results) => {
        if (err) reject(err);
        resolve(results[0].count === 0);
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      db.query('DELETE FROM reservas WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }
}

module.exports = Reserva;