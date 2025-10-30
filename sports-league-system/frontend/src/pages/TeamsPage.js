import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { teamsAPI } from '../services/api';

const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await teamsAPI.getAll();
        setTeams(response.data);
      } catch (error) {
        setError('Failed to fetch teams');
        console.error('Error fetching teams:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  if (loading) {
    return <div className="loading">Loading teams...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Group teams by country
  const teamsByCountry = teams.reduce((acc, team) => {
    if (!acc[team.country]) {
      acc[team.country] = [];
    }
    acc[team.country].push(team);
    return acc;
  }, {});

  return (
    <div className="container teams-page">
      <div className="page-header">
        <h1 className="page-title">Teams</h1>
        <p className="page-subtitle">Explore teams from around the world competing in our international league</p>
      </div>

      {Object.entries(teamsByCountry).map(([country, countryTeams]) => (
        <div key={country} className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <h2 className="card-title">🏴 {country}</h2>
            <span>{countryTeams.length} team{countryTeams.length !== 1 ? 's' : ''}</span>
          </div>
          
          <div className="card-grid">
            {countryTeams.map(team => (
              <div className="card" key={team.team_id}>
                <div className="card-header">
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="team-logo">{team.team_name.substring(0, 2)}</div>
                    <div>
                      <h3 className="card-title">{team.team_name}</h3>
                      <p style={{ margin: 0, color: '#7f8c8d' }}>{team.country}</p>
                    </div>
                  </div>
                </div>
                
                <div className="image-placeholder">
                  🏟️ Team Stadium Photo
                </div>
                
                <div className="card-content">
                  <p><strong>Team ID:</strong> {team.team_id}</p>
                  <p><strong>Founded:</strong> 1995 (Sample)</p>
                  <p><strong>Home Stadium:</strong> Sample Stadium</p>
                  <p><strong>Total Goals:</strong> {team.total_goals || 0}</p>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <Link 
                    to={`/teams/${team.team_id}/players`} 
                    className="btn btn-primary"
                  >
                    View Players
                  </Link>
                  <Link 
                    to={`/teams/${team.team_id}/sponsors`} 
                    className="btn btn-secondary"
                  >
                    Sponsors
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Team Statistics */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">League Statistics</h2>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{teams.length}</div>
            <div className="stat-label">Total Teams</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{Object.keys(teamsByCountry).length}</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {teams.reduce((sum, team) => sum + (team.total_goals || 0), 0)}
            </div>
            <div className="stat-label">Total Goals</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24</div>
            <div className="stat-label">Matches Played</div>
          </div>
        </div>
      </div>

      {/* Top Teams Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Featured Teams</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            {teams.slice(0, 3).map(team => (
              <div key={team.team_id} style={{ 
                padding: '1rem', 
                border: '1px solid #ecf0f1', 
                borderRadius: '10px',
                textAlign: 'center' 
              }}>
                <div className="team-logo" style={{ margin: '0 auto 1rem' }}>
                  {team.team_name.substring(0, 2)}
                </div>
                <h4>{team.team_name}</h4>
                <p>{team.country}</p>
                <p><strong>Goals:</strong> {team.total_goals || 0}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sample Sponsors Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Team Sponsors Overview</h2>
        </div>
        <div className="card-content">
          <p>Our teams are proudly sponsored by leading global brands:</p>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="image-placeholder" style={{ width: '100px', height: '100px', margin: '0 auto' }}>
                Nike
              </div>
              <p>Sportswear</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="image-placeholder" style={{ width: '100px', height: '100px', margin: '0 auto' }}>
                Coca-Cola
              </div>
              <p>Beverages</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="image-placeholder" style={{ width: '100px', height: '100px', margin: '0 auto' }}>
                Sony
              </div>
              <p>Electronics</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamsPage;