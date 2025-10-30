const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all teams
  router.get('/', (req, res) => {
    const query = 'SELECT * FROM team ORDER BY team_name';
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get team by ID
  router.get('/:id', (req, res) => {
    const query = 'SELECT * FROM team WHERE team_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Team not found' });
      }
      res.json(results[0]);
    });
  });

  // Get team sponsors
  router.get('/:id/sponsors', (req, res) => {
    const query = `
      SELECT t.team_name, s.sponsor_name, s.sponsor_industry
      FROM team t
      JOIN team_sponsor ts ON t.team_id = ts.team_id
      JOIN sponsor s ON ts.sponsor_id = s.sponsor_id
      WHERE t.team_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get team players
  router.get('/:id/players', (req, res) => {
    const query = `
      SELECT p.*, c.salary, c.start_date, c.end_date
      FROM player p
      JOIN contract c ON p.player_id = c.player_id
      WHERE c.team_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get team matches
  router.get('/:id/matches', (req, res) => {
    const query = `
      SELECT m.*, 
             th.team_name as home_team_name,
             ta.team_name as away_team_name,
             v.venue_name, v.venue_city, v.venue_country
      FROM league_match m
      JOIN team th ON m.home_team_id = th.team_id
      JOIN team ta ON m.away_team_id = ta.team_id
      JOIN venue v ON m.venue_id = v.venue_id
      WHERE m.home_team_id = ? OR m.away_team_id = ?
      ORDER BY m.match_date DESC
    `;
    db.query(query, [req.params.id, req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Create new team
  router.post('/', (req, res) => {
    const { team_name, country } = req.body;
    const query = 'INSERT INTO team (team_name, country) VALUES (?, ?)';
    db.query(query, [team_name, country], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ 
        message: 'Team created successfully', 
        team_id: results.insertId 
      });
    });
  });

  // Update team
  router.put('/:id', (req, res) => {
    const { team_name, country } = req.body;
    const query = 'UPDATE team SET team_name = ?, country = ? WHERE team_id = ?';
    db.query(query, [team_name, country, req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Team not found' });
      }
      res.json({ message: 'Team updated successfully' });
    });
  });

  // Delete team
  router.delete('/:id', (req, res) => {
    const query = 'DELETE FROM team WHERE team_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Team not found' });
      }
      res.json({ message: 'Team deleted successfully' });
    });
  });

  return router;
};