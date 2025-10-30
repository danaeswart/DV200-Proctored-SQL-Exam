import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { matchesAPI } from '../services/api';

const MatchDetailsPage = () => {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const [matchDetails, setMatchDetails] = useState(null);
  const [matchStats, setMatchStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMatchData = async () => {
      try {
        const [matchResponse, detailsResponse, statsResponse] = await Promise.all([
          matchesAPI.getById(id),
          matchesAPI.getDetails(id),
          matchesAPI.getStats(id)
        ]);
        
        setMatch(matchResponse.data);
        setMatchDetails(detailsResponse.data[0]);
        setMatchStats(statsResponse.data);
      } catch (error) {
        setError('Failed to fetch match details');
        console.error('Error fetching match details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatchData();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading match details...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!match) {
    return <div className="error">Match not found</div>;
  }

  const isUpcoming = new Date(match.match_date) >= new Date();

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Match Details</h1>
        <p className="page-subtitle">
          {match.home_team_name} vs {match.away_team_name}
        </p>
      </div>

      {/* Back Button */}
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/matches" className="btn btn-secondary">
          ← Back to Matches
        </Link>
      </div>

      {/* Match Header */}
      <div className="card">
        <div className="match-card" style={{ padding: '2rem' }}>
          <div className="match-teams">
            <div style={{ textAlign: 'center' }}>
              <div className="team-logo" style={{ width: '100px', height: '100px', fontSize: '2rem' }}>
                {match.home_team_name.substring(0, 2)}
              </div>
              <h2 style={{ margin: '1rem 0' }}>{match.home_team_name}</h2>
              <p style={{ color: '#7f8c8d' }}>Home Team</p>
              {!isUpcoming && (
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#27ae60', margin: '1rem 0' }}>
                  2
                </div>
              )}
            </div>
            
            <div style={{ textAlign: 'center', padding: '0 3rem' }}>
              <div className="match-vs" style={{ fontSize: '2rem', margin: '2rem 0' }}>
                {isUpcoming ? 'VS' : '2 - 1'}
              </div>
              <div style={{
                background: isUpcoming ? '#f39c12' : '#27ae60',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.9rem'
              }}>
                {isUpcoming ? 'UPCOMING' : 'FINAL'}
              </div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <div className="team-logo" style={{ width: '100px', height: '100px', fontSize: '2rem' }}>
                {match.away_team_name.substring(0, 2)}
              </div>
              <h2 style={{ margin: '1rem 0' }}>{match.away_team_name}</h2>
              <p style={{ color: '#7f8c8d' }}>Away Team</p>
              {!isUpcoming && (
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#e74c3c', margin: '1rem 0' }}>
                  1
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Match Information */}
      <div className="card-grid">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">📅 Match Information</h3>
          </div>
          <div className="card-content">
            <p><strong>Date:</strong> {new Date(match.match_date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> 15:00 (Sample)</p>
            <p><strong>Status:</strong> {isUpcoming ? 'Scheduled' : 'Completed'}</p>
            <p><strong>Match ID:</strong> {match.match_id}</p>
            <p><strong>Season:</strong> 2024-2025</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">🏟️ Venue Details</h3>
          </div>
          <div className="card-content">
            <div className="image-placeholder" style={{ height: '120px', marginBottom: '1rem' }}>
              🏟️ {match.venue_name}
            </div>
            <p><strong>Stadium:</strong> {match.venue_name}</p>
            <p><strong>City:</strong> {match.venue_city}</p>
            <p><strong>Country:</strong> {match.venue_country}</p>
            <p><strong>Capacity:</strong> 50,000 (Sample)</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">👨‍⚖️ Officials</h3>
          </div>
          <div className="card-content">
            <p><strong>Referee:</strong> {match.referee_name}</p>
            <p><strong>Assistant 1:</strong> John Assistant (Sample)</p>
            <p><strong>Assistant 2:</strong> Mike Helper (Sample)</p>
            <p><strong>4th Official:</strong> David Fourth (Sample)</p>
          </div>
        </div>
      </div>

      {/* Match Sponsors */}
      {matchDetails && matchDetails.sponsors && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">🏢 Match Sponsors</h3>
          </div>
          <div className="card-content">
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              {matchDetails.sponsors.split(',').map((sponsor, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <div className="image-placeholder" style={{ width: '100px', height: '100px', margin: '0 auto' }}>
                    {sponsor.trim()}
                  </div>
                  <p style={{ marginTop: '0.5rem' }}>{sponsor.trim()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Player Statistics */}
      {matchStats.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Player Statistics</h3>
          </div>
          <div className="card-content">
            <div className="table">
              <table style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>Position</th>
                    <th>Goals</th>
                    <th>Assists</th>
                    <th>Fouls</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {matchStats.map(stat => (
                    <tr key={stat.stat_id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div className="player-avatar" style={{ width: '35px', height: '35px', fontSize: '0.8rem' }}>
                            {stat.player_name.split(' ').map(name => name[0]).join('')}
                          </div>
                          <span>{stat.player_name}</span>
                        </div>
                      </td>
                      <td>{stat.player_position}</td>
                      <td>
                        <span style={{ 
                          background: stat.goals > 0 ? '#27ae60' : '#95a5a6',
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '50%',
                          fontSize: '0.9rem'
                        }}>
                          {stat.goals}
                        </span>
                      </td>
                      <td>
                        <span style={{ 
                          background: stat.assists > 0 ? '#3498db' : '#95a5a6',
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '50%',
                          fontSize: '0.9rem'
                        }}>
                          {stat.assists}
                        </span>
                      </td>
                      <td>
                        <span style={{ 
                          background: stat.fouls > 0 ? '#e74c3c' : '#95a5a6',
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '50%',
                          fontSize: '0.9rem'
                        }}>
                          {stat.fouls}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 'bold', color: '#2c3e50' }}>
                          {(Math.random() * 3 + 7).toFixed(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Match Timeline (for completed matches) */}
      {!isUpcoming && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">⏱️ Match Timeline</h3>
          </div>
          <div className="card-content">
            <div style={{ borderLeft: '3px solid #3498db', paddingLeft: '1rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 'bold', color: '#27ae60' }}>15' GOAL</div>
                <p>John Smith scores for {match.home_team_name}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 'bold', color: '#f39c12' }}>23' ⚠️ YELLOW CARD</div>
                <p>Carlos Ruiz cautioned for foul</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 'bold', color: '#27ae60' }}>45' GOAL</div>
                <p>Takumi Ito scores for {match.home_team_name}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 'bold', color: '#e74c3c' }}>67' GOAL</div>
                <p>Michael Johnson scores for {match.away_team_name}</p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontWeight: 'bold', color: '#95a5a6' }}>90' 🏁 FULL TIME</div>
                <p>Match ends: {match.home_team_name} 2-1 {match.away_team_name}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Broadcast Information */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">📺 Broadcast Information</h3>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div>
              <h4>TV Coverage</h4>
              <p><strong>Primary:</strong> ESPN</p>
              <p><strong>Secondary:</strong> Sky Sports</p>
              <p><strong>International:</strong> BBC Sport</p>
              <p><strong>Local:</strong> Supersport</p>
            </div>
            <div>
              <h4>Streaming</h4>
              <p><strong>Official Stream:</strong> League Pass</p>
              <p><strong>Mobile App:</strong> SportsApp</p>
              <p><strong>Radio:</strong> Sports Radio 101.5</p>
              <Link to="/broadcast" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                View Broadcast Details
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets Information */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">🎫 Ticket Information</h3>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div>
              <h4>Ticket Sales</h4>
              <p><strong>Status:</strong> {isUpcoming ? 'Available' : 'Sold Out'}</p>
              <p><strong>Price Range:</strong> $45 - $70</p>
              <p><strong>Seats Sold:</strong> 3 tickets in our system</p>
            </div>
            <div>
              <h4>Venue Access</h4>
              <p><strong>Gates Open:</strong> 13:00</p>
              <p><strong>Kick-off:</strong> 15:00</p>
              <p><strong>Parking:</strong> Available on-site</p>
              <Link to="/tickets" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                View Tickets
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchDetailsPage;