const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all broadcast records
  router.get('/', (req, res) => {
    const query = `
      SELECT b.*, br.broadcaster_name,
             m.match_date,
             th.team_name as home_team,
             ta.team_name as away_team,
             v.venue_name
      FROM broadcast b
      JOIN broadcaster br ON b.broadcaster_id = br.broadcaster_id
      JOIN league_match m ON b.match_id = m.match_id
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

  // Get broadcast revenue summary
  router.get('/revenue-summary', (req, res) => {
    const query = `
      SELECT br.broadcaster_name,
             COUNT(b.match_id) as matches_broadcast,
             SUM(b.revenue) as total_revenue,
             AVG(b.revenue) as avg_revenue_per_match
      FROM broadcast b
      JOIN broadcaster br ON b.broadcaster_id = br.broadcaster_id
      GROUP BY br.broadcaster_id, br.broadcaster_name
      ORDER BY total_revenue DESC
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get all broadcasters
  router.get('/broadcasters', (req, res) => {
    const query = 'SELECT * FROM broadcaster ORDER BY broadcaster_name';
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get broadcast by match ID
  router.get('/match/:matchId', (req, res) => {
    const query = `
      SELECT b.*, br.broadcaster_name
      FROM broadcast b
      JOIN broadcaster br ON b.broadcaster_id = br.broadcaster_id
      WHERE b.match_id = ?
    `;
    db.query(query, [req.params.matchId], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  return router;
};