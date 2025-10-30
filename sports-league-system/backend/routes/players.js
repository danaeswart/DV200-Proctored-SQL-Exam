const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all players
  router.get('/', (req, res) => {
    const query = `
      SELECT p.*, t.team_name, c.salary
      FROM player p
      LEFT JOIN contract c ON p.player_id = c.player_id
      LEFT JOIN team t ON c.team_id = t.team_id
      ORDER BY p.player_name
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get player by ID
  router.get('/:id', (req, res) => {
    const query = `
      SELECT p.*, t.team_name, c.salary, c.start_date, c.end_date, c.bonus, c.performance_clause
      FROM player p
      LEFT JOIN contract c ON p.player_id = c.player_id
      LEFT JOIN team t ON c.team_id = t.team_id
      WHERE p.player_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Player not found' });
      }
      res.json(results[0]);
    });
  });

  // Get player statistics using stored procedure
  router.get('/:id/stats', (req, res) => {
    const query = 'CALL player_stats(?)';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results[0]);
    });
  });

  // Get player performance by match
  router.get('/:id/performance', (req, res) => {
    const query = `
      SELECT s.*, m.match_date, 
             th.team_name as home_team, ta.team_name as away_team
      FROM statistics s
      JOIN league_match m ON s.match_id = m.match_id
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      WHERE s.player_id = ?
      ORDER BY m.match_date DESC
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Create new player
  router.post('/', (req, res) => {
    const { player_name, player_position } = req.body;
    const query = 'INSERT INTO player (player_name, player_position) VALUES (?, ?)';
    db.query(query, [player_name, player_position], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ 
        message: 'Player created successfully', 
        player_id: results.insertId 
      });
    });
  });

  // Update player
  router.put('/:id', (req, res) => {
    const { player_name, player_position } = req.body;
    const query = 'UPDATE player SET player_name = ?, player_position = ? WHERE player_id = ?';
    db.query(query, [player_name, player_position, req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Player not found' });
      }
      res.json({ message: 'Player updated successfully' });
    });
  });

  // Delete player
  router.delete('/:id', (req, res) => {
    const query = 'DELETE FROM player WHERE player_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Player not found' });
      }
      res.json({ message: 'Player deleted successfully' });
    });
  });

  return router;
};