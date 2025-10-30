import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { matchesAPI, statisticsAPI } from '../services/api';

const HomePage = () => {
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [matchesResponse, statsResponse] = await Promise.all([
          matchesAPI.getUpcoming(),
          statisticsAPI.getOverview()
        ]);
        
        setUpcomingMatches(matchesResponse.data);
        setStats(statsResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home-page">
      {/* Hero Header Section */}
      <div className="hero-header">
        <div className="hero-content">
          <h1 className="hero-title">International Sports League</h1>
          <h2 className="hero-subtitle">Premier Global Competition</h2>
          <p className="hero-description">
            Experience the ultimate sports management system connecting teams, players, and fans 
            from around the world. Track matches, explore player statistics, and witness the 
            excitement of international competition.
          </p>
          <div className="hero-actions">
            <Link to="/matches" className="btn btn-primary hero-btn">Explore Matches</Link>
            <Link to="/teams" className="btn btn-secondary hero-btn">View Teams</Link>
          </div>
        </div>
      </div>

      <div className="container">
      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.total_teams || 9}</div>
          <div className="stat-label">Teams</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.total_players || 7}</div>
          <div className="stat-label">Players</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.total_matches || 4}</div>
          <div className="stat-label">Matches</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.total_goals || 8}</div>
          <div className="stat-label">Goals Scored</div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="card">
        <div className="image-placeholder">
          🏟️ Stadium Image Placeholder
        </div>
        <h2>International Sports League</h2>
        <p>Experience the excitement of international football with teams from around the globe. From Orlando Pirates to Real Madrid, witness the best talent compete across multiple venues.</p>
        <Link to="/matches" className="btn btn-primary">View All Matches</Link>
      </div>

      {/* Upcoming Matches */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Upcoming Matches</h2>
          <Link to="/matches" className="btn btn-secondary">View All</Link>
        </div>
        <div className="card-content">
          {upcomingMatches.length > 0 ? (
            upcomingMatches.slice(0, 3).map(match => (
              <div className="match-card" key={match.match_id}>
                <div className="match-teams">
                  <div className="team-logo">{match.home_team_name.substring(0, 2)}</div>
                  <div>
                    <div className="team-name">{match.home_team_name}</div>
                  </div>
                  <div className="match-vs">VS</div>
                  <div>
                    <div className="team-name">{match.away_team_name}</div>
                  </div>
                  <div className="team-logo">{match.away_team_name.substring(0, 2)}</div>
                </div>
                <div className="match-info">
                  <div className="match-date">{new Date(match.match_date).toLocaleDateString()}</div>
                  <div className="match-venue">{match.venue_name}, {match.venue_city}</div>
                </div>
              </div>
            ))
          ) : (
            <p>No upcoming matches scheduled</p>
          )}
        </div>
      </div>

      {/* Quick Links */}
      <div className="card-grid">
        <div className="card">
          <h3>Teams</h3>
          <div className="image-placeholder">Team Logos</div>
          <p>Explore teams from different countries including South Africa, Spain, USA, and more. View team details, players, and sponsors.</p>
          <Link to="/teams" className="btn btn-primary">Browse Teams</Link>
        </div>
        
        <div className="card">
          <h3>Players</h3>
          <div className="image-placeholder">🏃‍♂️ Player Profiles</div>
          <p>Discover player statistics, contract information, and performance data across all matches and teams.</p>
          <Link to="/players" className="btn btn-primary">View Players</Link>
        </div>
        
        <div className="card">
          <h3>Sponsors</h3>
          <div className="image-placeholder">🏢 Sponsor Logos</div>
          <p>Check out our league sponsors including Nike, Coca-Cola, and Sony, and see which teams they support.</p>
          <Link to="/sponsors" className="btn btn-primary">View Sponsors</Link>
        </div>
      </div>

      {/* League Information */}
      <div className="card">
        <h2>League Information</h2>
        <div className="card-grid">
          <div>
            <h4>Current Season</h4>
            <p>2024-2025 International Sports League featuring teams from multiple continents competing for the championship.</p>
          </div>
          <div>
            <h4>Venues</h4>
            <p>Matches are held across prestigious venues including Cape Town Stadium, Camp Nou, Yankee Stadium, and Tokyo Dome.</p>
          </div>
          <div>
            <h4>Broadcasting</h4>
            <p>Live coverage available through multiple broadcasters including ESPN, Sky Sports, BBC Sport, and Supersport.</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default HomePage;