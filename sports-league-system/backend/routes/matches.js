const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all matches
  router.get('/', (req, res) => {
    const query = `
      SELECT m.*, 
             th.team_name as home_team_name,
             ta.team_name as away_team_name,
             v.venue_name, v.venue_city, v.venue_country,
             r.referee_name
      FROM league_match m
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      JOIN venue v ON m.venue_id = v.venue_id
      JOIN referee r ON m.referee_id = r.referee_id
      ORDER BY m.match_date DESC
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get upcoming matches
  router.get('/upcoming', (req, res) => {
    const query = `
      SELECT m.*, 
             th.team_name as home_team_name,
             ta.team_name as away_team_name,
             v.venue_name, v.venue_city, v.venue_country,
             r.referee_name
      FROM league_match m
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      JOIN venue v ON m.venue_id = v.venue_id
      JOIN referee r ON m.referee_id = r.referee_id
      WHERE m.match_date >= CURDATE()
      ORDER BY m.match_date ASC
      LIMIT 10
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get match details using stored procedure
  router.get('/:id/details', (req, res) => {
    const query = 'CALL match_details(?)';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results[0]);
    });
  });

  // Get match statistics
  router.get('/:id/stats', (req, res) => {
    const query = `
      SELECT s.*, p.player_name, p.player_position
      FROM statistics s
      JOIN player p ON s.player_id = p.player_id
      WHERE s.match_id = ?
      ORDER BY s.goals DESC, s.assists DESC
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get match by ID
  router.get('/:id', (req, res) => {
    const query = `
      SELECT m.*, 
             th.team_name as home_team_name,
             ta.team_name as away_team_name,
             v.venue_name, v.venue_city, v.venue_country,
             r.referee_name
      FROM league_match m
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      JOIN venue v ON m.venue_id = v.venue_id
      JOIN referee r ON m.referee_id = r.referee_id
      WHERE m.match_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Match not found' });
      }
      res.json(results[0]);
    });
  });

  // Create new match
  router.post('/', (req, res) => {
    const { home_team_id, away_team_id, venue_id, referee_id, match_date } = req.body;
    const query = `
      INSERT INTO league_match (home_team_id, away_team_id, venue_id, referee_id, match_date) 
      VALUES (?, ?, ?, ?, ?)
    `;
    db.query(query, [home_team_id, away_team_id, venue_id, referee_id, match_date], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ 
        message: 'Match created successfully', 
        match_id: results.insertId 
      });
    });
  });

  // Update match
  router.put('/:id', (req, res) => {
    const { home_team_id, away_team_id, venue_id, referee_id, match_date } = req.body;
    const query = `
      UPDATE league_match 
      SET home_team_id = ?, away_team_id = ?, venue_id = ?, referee_id = ?, match_date = ? 
      WHERE match_id = ?
    `;
    db.query(query, [home_team_id, away_team_id, venue_id, referee_id, match_date, req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Match not found' });
      }
      res.json({ message: 'Match updated successfully' });
    });
  });

  // Delete match
  router.delete('/:id', (req, res) => {
    const query = 'DELETE FROM league_match WHERE match_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Match not found' });
      }
      res.json({ message: 'Match deleted successfully' });
    });
  });

  return router;
};