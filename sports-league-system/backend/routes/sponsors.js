const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all sponsors
  router.get('/', (req, res) => {
    const query = 'SELECT * FROM sponsor ORDER BY sponsor_name';
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get sponsor by ID
  router.get('/:id', (req, res) => {
    const query = 'SELECT * FROM sponsor WHERE sponsor_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Sponsor not found' });
      }
      res.json(results[0]);
    });
  });

  // Get teams sponsored by this sponsor
  router.get('/:id/teams', (req, res) => {
    const query = `
      SELECT t.*, ts.team_sponsor_id
      FROM team t
      JOIN team_sponsor ts ON t.team_id = ts.team_id
      WHERE ts.sponsor_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get matches sponsored by this sponsor
  router.get('/:id/matches', (req, res) => {
    const query = `
      SELECT m.*, 
             th.team_name as home_team_name,
             ta.team_name as away_team_name,
             v.venue_name
      FROM league_match m
      JOIN match_sponsor ms ON m.match_id = ms.match_id
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      JOIN venue v ON m.venue_id = v.venue_id
      WHERE ms.sponsor_id = ?
      ORDER BY m.match_date DESC
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  return router;
};