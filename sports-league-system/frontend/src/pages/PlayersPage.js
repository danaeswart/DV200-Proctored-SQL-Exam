import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { playersAPI } from '../services/api';

const PlayersPage = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterPosition, setFilterPosition] = useState('All');

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await playersAPI.getAll();
        setPlayers(response.data);
      } catch (error) {
        setError('Failed to fetch players');
        console.error('Error fetching players:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, []);

  if (loading) {
    return <div className="loading">Loading players...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Get unique positions
  const positions = ['All', ...new Set(players.map(player => player.player_position))];
  
  // Filter players by position
  const filteredPlayers = filterPosition === 'All' 
    ? players 
    : players.filter(player => player.player_position === filterPosition);

  // Group players by position
  const playersByPosition = filteredPlayers.reduce((acc, player) => {
    const position = player.player_position || 'Unknown';
    if (!acc[position]) {
      acc[position] = [];
    }
    acc[position].push(player);
    return acc;
  }, {});

  return (
    <div className="container players-page">
      <div className="page-header">
        <h1 className="page-title">Players</h1>
        <p className="page-subtitle">Meet the talented athletes competing in our international league</p>
      </div>

      {/* Filter Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Filter by Position</h2>
        </div>
        <div className="card-content">
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {positions.map(position => (
              <button
                key={position}
                className={`btn ${filterPosition === position ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilterPosition(position)}
              >
                {position} {position !== 'All' && `(${players.filter(p => p.player_position === position).length})`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Players Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{filteredPlayers.length}</div>
          <div className="stat-label">Players</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{Object.keys(playersByPosition).length}</div>
          <div className="stat-label">Positions</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{filteredPlayers.filter(p => p.team_name).length}</div>
          <div className="stat-label">With Contracts</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {filteredPlayers.reduce((sum, player) => {
              const salary = parseFloat(player.salary) || 0;
              return sum + salary;
            }, 0).toLocaleString()}
          </div>
          <div className="stat-label">Total Salaries</div>
        </div>
      </div>

      {/* Players by Position */}
      {Object.entries(playersByPosition).map(([position, positionPlayers]) => (
        <div key={position} className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <h2 className="card-title">{position}</h2>
            <span>{positionPlayers.length} player{positionPlayers.length !== 1 ? 's' : ''}</span>
          </div>
          
          <div className="card-grid">
            {positionPlayers.map(player => (
              <div className="card" key={player.player_id}>
                <div className="card-header">
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="player-avatar">
                      {player.player_name.split(' ').map(name => name[0]).join('')}
                    </div>
                    <div>
                      <h3 className="card-title">{player.player_name}</h3>
                      <p style={{ margin: 0, color: '#7f8c8d' }}>{player.player_position}</p>
                    </div>
                  </div>
                </div>
                
                <div className="image-placeholder">
                  📸 Player Photo
                </div>
                
                <div className="card-content">
                  <p><strong>Team:</strong> {player.team_name || 'Free Agent'}</p>
                  <p><strong>Position:</strong> {player.player_position}</p>
                  <p><strong>Salary:</strong> ${parseFloat(player.salary || 0).toLocaleString()}</p>
                  <p><strong>Player ID:</strong> {player.player_id}</p>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <Link 
                    to={`/players/${player.player_id}/stats`} 
                    className="btn btn-primary"
                  >
                    View Stats
                  </Link>
                  <Link 
                    to={`/players/${player.player_id}/contract`} 
                    className="btn btn-secondary"
                  >
                    Contract
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Top Players Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Featured Players</h2>
        </div>
        <div className="card-content">
          <div className="table">
            <table style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Position</th>
                  <th>Team</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {players.slice(0, 5).map(player => (
                  <tr key={player.player_id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div className="player-avatar" style={{ width: '40px', height: '40px', fontSize: '0.8rem' }}>
                          {player.player_name.split(' ').map(name => name[0]).join('')}
                        </div>
                        <span>{player.player_name}</span>
                      </div>
                    </td>
                    <td>{player.player_position}</td>
                    <td>{player.team_name || 'Free Agent'}</td>
                    <td>${parseFloat(player.salary || 0).toLocaleString()}</td>
                    <td>
                      <Link to={`/players/${player.player_id}`} className="btn btn-primary" style={{ fontSize: '0.8rem', padding: '0.5rem' }}>
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Player Contracts Info */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Contract Information</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div>
              <h4>Current Contracts</h4>
              <p>Most players have active contracts with teams, including base salaries and performance bonuses.</p>
              <ul style={{ marginTop: '1rem' }}>
                <li>Base salary ranging from $45,000 to $70,000</li>
                <li>Performance bonuses up to $10,000</li>
                <li>Special clauses for goals, assists, and achievements</li>
              </ul>
            </div>
            <div>
              <h4>Player Statistics</h4>
              <p>Track player performance across matches including goals, assists, and disciplinary records.</p>
              <ul style={{ marginTop: '1rem' }}>
                <li>Match-by-match performance tracking</li>
                <li>Season totals and averages</li>
                <li>Historical performance data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayersPage;