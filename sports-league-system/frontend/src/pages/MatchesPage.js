import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { matchesAPI } from '../services/api';

const MatchesPage = () => {
  const [matches, setMatches] = useState([]);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const [allMatches, upcoming] = await Promise.all([
          matchesAPI.getAll(),
          matchesAPI.getUpcoming()
        ]);
        
        setMatches(allMatches.data);
        setUpcomingMatches(upcoming.data);
      } catch (error) {
        setError('Failed to fetch matches');
        console.error('Error fetching matches:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (loading) {
    return <div className="loading">Loading matches...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Separate completed and upcoming matches
  const today = new Date();
  const completedMatches = matches.filter(match => new Date(match.match_date) < today);
  const futureMatches = matches.filter(match => new Date(match.match_date) >= today);

  return (
    <div className="container matches-page">
      <div className="page-header">
        <h1 className="page-title">Matches</h1>
        <p className="page-subtitle">Follow all matches in our international sports league</p>
      </div>

      {/* Match Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{matches.length}</div>
          <div className="stat-label">Total Matches</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completedMatches.length}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{futureMatches.length}</div>
          <div className="stat-label">Upcoming</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{new Set(matches.map(m => m.venue_name)).size}</div>
          <div className="stat-label">Venues</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('all')}
            >
              All Matches ({matches.length})
            </button>
            <button
              className={`btn ${activeTab === 'upcoming' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('upcoming')}
            >
              Upcoming ({futureMatches.length})
            </button>
            <button
              className={`btn ${activeTab === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('completed')}
            >
              Completed ({completedMatches.length})
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Matches Section */}
      {(activeTab === 'all' || activeTab === 'upcoming') && futureMatches.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">🔥 Upcoming Matches</h2>
          </div>
          <div className="card-content">
            {futureMatches.map(match => (
              <div className="match-card" key={match.match_id}>
                <div className="match-teams">
                  <div className="team-logo">{match.home_team_name.substring(0, 2)}</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{match.home_team_name}</div>
                    <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Home</div>
                  </div>
                  <div className="match-vs">VS</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{match.away_team_name}</div>
                    <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Away</div>
                  </div>
                  <div className="team-logo">{match.away_team_name.substring(0, 2)}</div>
                </div>
                <div className="match-info">
                  <div className="match-date">{new Date(match.match_date).toLocaleDateString()}</div>
                  <div className="match-venue">{match.venue_name}</div>
                  <div className="match-venue">{match.venue_city}, {match.venue_country}</div>
                  <div style={{ marginTop: '0.5rem' }}>
                    <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Referee: {match.referee_name}</span>
                  </div>
                  <Link to={`/matches/${match.match_id}`} className="btn btn-primary" style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Matches Section */}
      {(activeTab === 'all' || activeTab === 'completed') && completedMatches.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">✅ Recent Results</h2>
          </div>
          <div className="card-content">
            {completedMatches.slice(0, activeTab === 'completed' ? completedMatches.length : 5).map(match => (
              <div className="match-card" key={match.match_id}>
                <div className="match-teams">
                  <div className="team-logo">{match.home_team_name.substring(0, 2)}</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{match.home_team_name}</div>
                    <div style={{ color: '#27ae60', fontSize: '1.2rem', fontWeight: 'bold' }}>2</div>
                  </div>
                  <div className="match-vs">-</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{match.away_team_name}</div>
                    <div style={{ color: '#e74c3c', fontSize: '1.2rem', fontWeight: 'bold' }}>1</div>
                  </div>
                  <div className="team-logo">{match.away_team_name.substring(0, 2)}</div>
                </div>
                <div className="match-info">
                  <div className="match-date">{new Date(match.match_date).toLocaleDateString()}</div>
                  <div className="match-venue">{match.venue_name}</div>
                  <div className="match-venue">{match.venue_city}, {match.venue_country}</div>
                  <div style={{ marginTop: '0.5rem' }}>
                    <span style={{ 
                      fontSize: '0.8rem', 
                      color: 'white', 
                      background: '#27ae60', 
                      padding: '2px 6px', 
                      borderRadius: '3px' 
                    }}>
                      Final
                    </span>
                  </div>
                  <Link to={`/matches/${match.match_id}`} className="btn btn-secondary" style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
                    Match Report
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Venues Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Match Venues</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            {Array.from(new Set(matches.map(match => `${match.venue_name}|${match.venue_city}|${match.venue_country}`)))
              .map(venueInfo => {
                const [name, city, country] = venueInfo.split('|');
                const venueMatches = matches.filter(m => m.venue_name === name);
                return (
                  <div key={venueInfo} className="card">
                    <div className="image-placeholder">🏟️ {name}</div>
                    <h4>{name}</h4>
                    <p>{city}, {country}</p>
                    <p><strong>Matches:</strong> {venueMatches.length}</p>
                    <p><strong>Capacity:</strong> 50,000 (Sample)</p>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Match Schedule Table */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Complete Schedule</h2>
        </div>
        <div className="card-content">
          <div className="table">
            <table style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Home Team</th>
                  <th>Away Team</th>
                  <th>Venue</th>
                  <th>Referee</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {matches.map(match => (
                  <tr key={match.match_id}>
                    <td>{new Date(match.match_date).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div className="team-logo" style={{ width: '30px', height: '30px', fontSize: '0.7rem' }}>
                          {match.home_team_name.substring(0, 2)}
                        </div>
                        <span>{match.home_team_name}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div className="team-logo" style={{ width: '30px', height: '30px', fontSize: '0.7rem' }}>
                          {match.away_team_name.substring(0, 2)}
                        </div>
                        <span>{match.away_team_name}</span>
                      </div>
                    </td>
                    <td>{match.venue_name}</td>
                    <td>{match.referee_name}</td>
                    <td>
                      <span style={{
                        padding: '2px 6px',
                        borderRadius: '3px',
                        fontSize: '0.8rem',
                        color: 'white',
                        background: new Date(match.match_date) >= today ? '#f39c12' : '#27ae60'
                      }}>
                        {new Date(match.match_date) >= today ? 'Scheduled' : 'Completed'}
                      </span>
                    </td>
                    <td>
                      <Link 
                        to={`/matches/${match.match_id}`} 
                        className="btn btn-primary" 
                        style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchesPage;