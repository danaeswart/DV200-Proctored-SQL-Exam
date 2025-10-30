const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all tickets
  router.get('/', (req, res) => {
    const query = `
      SELECT t.*, f.fan_name, f.email,
             m.match_date,
             th.team_name as home_team,
             ta.team_name as away_team,
             v.venue_name
      FROM ticket t
      JOIN fan f ON t.fan_id = f.fan_id
      JOIN league_match m ON t.match_id = m.match_id
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      JOIN venue v ON m.venue_id = v.venue_id
      ORDER BY m.match_date DESC
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get tickets by fan ID
  router.get('/fan/:fanId', (req, res) => {
    const query = `
      SELECT t.*, f.fan_name, f.email,
             m.match_date,
             th.team_name as home_team,
             ta.team_name as away_team,
             v.venue_name, v.venue_city
      FROM ticket t
      JOIN fan f ON t.fan_id = f.fan_id
      JOIN league_match m ON t.match_id = m.match_id
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      JOIN venue v ON m.venue_id = v.venue_id
      WHERE f.fan_id = ?
      ORDER BY m.match_date DESC
    `;
    db.query(query, [req.params.fanId], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get tickets by match ID
  router.get('/match/:matchId', (req, res) => {
    const query = `
      SELECT t.*, f.fan_name, f.email
      FROM ticket t
      JOIN fan f ON t.fan_id = f.fan_id
      WHERE t.match_id = ?
      ORDER BY t.seat_number
    `;
    db.query(query, [req.params.matchId], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get all fans
  router.get('/fans', (req, res) => {
    const query = 'SELECT * FROM fan ORDER BY fan_name';
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  return router;
};