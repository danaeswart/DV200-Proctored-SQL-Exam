const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all venues
  router.get('/', (req, res) => {
    const query = 'SELECT * FROM venue ORDER BY venue_name';
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get venue by ID
  router.get('/:id', (req, res) => {
    const query = 'SELECT * FROM venue WHERE venue_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Venue not found' });
      }
      res.json(results[0]);
    });
  });

  // Create new venue
  router.post('/', (req, res) => {
    const { venue_name, venue_city, venue_country, capacity } = req.body;
    const query = `
      INSERT INTO venue (venue_name, venue_city, venue_country, capacity) 
      VALUES (?, ?, ?, ?)
    `;
    db.query(query, [venue_name, venue_city, venue_country, capacity], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ 
        message: 'Venue created successfully', 
        venue_id: results.insertId 
      });
    });
  });

  // Update venue
  router.put('/:id', (req, res) => {
    const { venue_name, venue_city, venue_country, capacity } = req.body;
    const query = `
      UPDATE venue 
      SET venue_name = ?, venue_city = ?, venue_country = ?, capacity = ? 
      WHERE venue_id = ?
    `;
    db.query(query, [venue_name, venue_city, venue_country, capacity, req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Venue not found' });
      }
      res.json({ message: 'Venue updated successfully' });
    });
  });

  // Delete venue
  router.delete('/:id', (req, res) => {
    const query = 'DELETE FROM venue WHERE venue_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Venue not found' });
      }
      res.json({ message: 'Venue deleted successfully' });
    });
  });

  return router;
};