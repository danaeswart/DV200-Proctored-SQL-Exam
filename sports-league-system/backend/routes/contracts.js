const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // Get all contracts
  router.get('/', (req, res) => {
    const query = `
      SELECT pc.*, 
             p.player_name, 
             t.team_name
      FROM player_contract pc
      JOIN player p ON pc.player_id = p.player_id
      JOIN team t ON pc.team_id = t.team_id
      ORDER BY pc.start_date DESC
    `;
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  });

  // Get contract by ID
  router.get('/:id', (req, res) => {
    const query = `
      SELECT pc.*, 
             p.player_name, 
             t.team_name
      FROM player_contract pc
      JOIN player p ON pc.player_id = p.player_id
      JOIN team t ON pc.team_id = t.team_id
      WHERE pc.contract_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Contract not found' });
      }
      res.json(results[0]);
    });
  });

  // Create new contract
  router.post('/', (req, res) => {
    const { player_id, team_id, start_date, end_date, salary, bonus, performance_clause } = req.body;
    const query = `
      INSERT INTO player_contract (player_id, team_id, start_date, end_date, salary, bonus, performance_clause) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(query, [player_id, team_id, start_date, end_date, salary, bonus, performance_clause], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ 
        message: 'Contract created successfully', 
        contract_id: results.insertId 
      });
    });
  });

  // Update contract
  router.put('/:id', (req, res) => {
    const { player_id, team_id, start_date, end_date, salary, bonus, performance_clause } = req.body;
    const query = `
      UPDATE player_contract 
      SET player_id = ?, team_id = ?, start_date = ?, end_date = ?, salary = ?, bonus = ?, performance_clause = ?
      WHERE contract_id = ?
    `;
    db.query(query, [player_id, team_id, start_date, end_date, salary, bonus, performance_clause, req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Contract not found' });
      }
      res.json({ message: 'Contract updated successfully' });
    });
  });

  // Delete contract
  router.delete('/:id', (req, res) => {
    const query = 'DELETE FROM player_contract WHERE contract_id = ?';
    db.query(query, [req.params.id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Contract not found' });
      }
      res.json({ message: 'Contract deleted successfully' });
    });
  });

  return router;
};