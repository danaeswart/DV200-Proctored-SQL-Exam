const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get top performing players
  router.get('/top-players', (req, res) => {
    const query = `
      SELECT p.player_name, p.player_position,
             SUM(s.goals) as total_goals,
             SUM(s.assists) as total_assists,
             SUM(s.fouls) as total_fouls,
             COUNT(s.match_id) as matches_played
      FROM player p
      JOIN statistics s ON p.player_id = s.player_id
      GROUP BY p.player_id, p.player_name, p.player_position
      ORDER BY total_goals DESC, total_assists DESC
      LIMIT 20
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get league statistics overview
  router.get('/overview', (req, res) => {
    const query = `
      SELECT 
        COUNT(DISTINCT p.player_id) as total_players,
        COUNT(DISTINCT t.team_id) as total_teams,
        COUNT(DISTINCT m.match_id) as total_matches,
        SUM(s.goals) as total_goals,
        SUM(s.assists) as total_assists
      FROM player p
      CROSS JOIN team t
      CROSS JOIN league_match m
      LEFT JOIN statistics s ON 1=1
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results[0]);
    });
  });

  return router;
};