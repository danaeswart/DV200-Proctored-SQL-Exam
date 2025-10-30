import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { sponsorsAPI } from '../services/api';

const SponsorsPage = () => {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSponsor, setSelectedSponsor] = useState(null);
  const [sponsorTeams, setSponsorTeams] = useState([]);
  const [sponsorMatches, setSponsorMatches] = useState([]);

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        const response = await sponsorsAPI.getAll();
        setSponsors(response.data);
      } catch (error) {
        setError('Failed to fetch sponsors');
        console.error('Error fetching sponsors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSponsors();
  }, []);

  const handleSponsorClick = async (sponsor) => {
    setSelectedSponsor(sponsor);
    try {
      const [teamsResponse, matchesResponse] = await Promise.all([
        sponsorsAPI.getTeams(sponsor.sponsor_id),
        sponsorsAPI.getMatches(sponsor.sponsor_id)
      ]);
      setSponsorTeams(teamsResponse.data);
      setSponsorMatches(matchesResponse.data);
    } catch (error) {
      console.error('Error fetching sponsor details:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading sponsors...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Group sponsors by industry
  const sponsorsByIndustry = sponsors.reduce((acc, sponsor) => {
    if (!acc[sponsor.sponsor_industry]) {
      acc[sponsor.sponsor_industry] = [];
    }
    acc[sponsor.sponsor_industry].push(sponsor);
    return acc;
  }, {});

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Sponsors</h1>
        <p className="page-subtitle">Meet our valued partners supporting the international sports league</p>
      </div>

      {/* Sponsor Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{sponsors.length}</div>
          <div className="stat-label">Total Sponsors</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{Object.keys(sponsorsByIndustry).length}</div>
          <div className="stat-label">Industries</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">12</div>
          <div className="stat-label">Team Partnerships</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">7</div>
          <div className="stat-label">Match Sponsorships</div>
        </div>
      </div>

      {/* Sponsors by Industry */}
      {Object.entries(sponsorsByIndustry).map(([industry, industrySponsors]) => (
        <div key={industry} className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <h2 className="card-title">🏢 {industry}</h2>
            <span>{industrySponsors.length} sponsor{industrySponsors.length !== 1 ? 's' : ''}</span>
          </div>
          
          <div className="card-grid">
            {industrySponsors.map(sponsor => (
              <div 
                className="card" 
                key={sponsor.sponsor_id}
                onClick={() => handleSponsorClick(sponsor)}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-header">
                  <h3 className="card-title">{sponsor.sponsor_name}</h3>
                  <div style={{
                    background: '#3498db',
                    color: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '12px',
                    fontSize: '0.8rem'
                  }}>
                    {sponsor.sponsor_industry}
                  </div>
                </div>
                
                <div className="image-placeholder" style={{ height: '150px' }}>
                  🏢 {sponsor.sponsor_name} Logo
                </div>
                
                <div className="card-content">
                  <p><strong>Industry:</strong> {sponsor.sponsor_industry}</p>
                  <p><strong>Sponsor ID:</strong> {sponsor.sponsor_id}</p>
                  <p><strong>Partnership Since:</strong> 2020 (Sample)</p>
                  <p><strong>Investment:</strong> $2.5M (Sample)</p>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button 
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSponsorClick(sponsor);
                    }}
                  >
                    View Details
                  </button>
                  <Link 
                    to={`/sponsors/${sponsor.sponsor_id}/teams`} 
                    className="btn btn-secondary"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Funded Teams
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Selected Sponsor Details */}
      {selectedSponsor && (
        <div className="card" style={{ border: '2px solid #3498db' }}>
          <div className="card-header">
            <h2 className="card-title">{selectedSponsor.sponsor_name} Details</h2>
            <button 
              className="btn btn-secondary"
              onClick={() => setSelectedSponsor(null)}
            >
              Close
            </button>
          </div>
          
          <div className="card-grid">
            {/* Sponsored Teams */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Sponsored Teams</h3>
              </div>
              <div className="card-content">
                {sponsorTeams.length > 0 ? (
                  sponsorTeams.map(team => (
                    <div key={team.team_id} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '0.5rem 0', 
                      borderBottom: '1px solid #ecf0f1' 
                    }}>
                      <div className="team-logo" style={{ width: '40px', height: '40px', fontSize: '0.8rem' }}>
                        {team.team_name.substring(0, 2)}
                      </div>
                      <div>
                        <strong>{team.team_name}</strong>
                        <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>{team.country}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No team sponsorships found</p>
                )}
              </div>
            </div>

            {/* Sponsored Matches */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">🏟️ Sponsored Matches</h3>
              </div>
              <div className="card-content">
                {sponsorMatches.length > 0 ? (
                  sponsorMatches.slice(0, 3).map(match => (
                    <div key={match.match_id} style={{ 
                      padding: '0.5rem 0', 
                      borderBottom: '1px solid #ecf0f1' 
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>{match.home_team_name} vs {match.away_team_name}</strong>
                          <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>
                            {new Date(match.match_date).toLocaleDateString()} - {match.venue_name}
                          </p>
                        </div>
                        <Link 
                          to={`/matches/${match.match_id}`} 
                          className="btn btn-primary"
                          style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No match sponsorships found</p>
                )}
              </div>
            </div>
          </div>

          {/* Sponsor Information */}
          <div className="card-content">
            <div className="card-grid">
              <div>
                <h4>Company Information</h4>
                <p><strong>Name:</strong> {selectedSponsor.sponsor_name}</p>
                <p><strong>Industry:</strong> {selectedSponsor.sponsor_industry}</p>
                <p><strong>Founded:</strong> 1971 (Sample)</p>
                <p><strong>Headquarters:</strong> Global (Sample)</p>
              </div>
              <div>
                <h4>Partnership Details</h4>
                <p><strong>Teams Sponsored:</strong> {sponsorTeams.length}</p>
                <p><strong>Matches Sponsored:</strong> {sponsorMatches.length}</p>
                <p><strong>Contract Period:</strong> 2020-2025 (Sample)</p>
                <p><strong>Investment Value:</strong> $2.5M annually (Sample)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sponsorship Benefits */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Sponsorship Benefits</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div>
              <h4>Brand Visibility</h4>
              <ul>
                <li>Stadium advertising and branding</li>
                <li>Television and streaming exposure</li>
                <li>Digital and social media presence</li>
                <li>Match day promotional activities</li>
              </ul>
            </div>
            <div>
              <h4>Partnership Packages</h4>
              <ul>
                <li>Team jersey sponsorship</li>
                <li>Stadium naming rights</li>
                <li>Match title sponsorship</li>
                <li>Official league partner status</li>
              </ul>
            </div>
            <div>
              <h4>Marketing Opportunities</h4>
              <ul>
                <li>Exclusive product launches</li>
                <li>Fan engagement activities</li>
                <li>Player endorsement deals</li>
                <li>Corporate hospitality packages</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Breakdown */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Industry Analysis</h2>
        </div>
        <div className="card-content">
          <div className="stats-grid">
            {Object.entries(sponsorsByIndustry).map(([industry, industrySponsors]) => (
              <div key={industry} className="stat-card">
                <div className="stat-number">{industrySponsors.length}</div>
                <div className="stat-label">{industry}</div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <h4>Top Industries in Sports Sponsorship</h4>
            <div className="card-grid">
              <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <strong>Sportswear</strong>
                <p>Leading provider of athletic equipment and apparel for teams and players.</p>
              </div>
              <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <strong>Beverages</strong>
                <p>Official drink partners providing refreshments for players and fans.</p>
              </div>
              <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <strong>Electronics</strong>
                <p>Technology partners supporting broadcasting and digital experiences.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">📞 Partnership Opportunities</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div>
              <h4>Become a Sponsor</h4>
              <p>Join our family of prestigious sponsors and elevate your brand through sports partnership.</p>
              <button className="btn btn-primary">Contact Partnership Team</button>
            </div>
            <div>
              <h4>Sponsorship Tiers</h4>
              <ul>
                <li><strong>Platinum:</strong> $5M+ - League naming rights</li>
                <li><strong>Gold:</strong> $2-5M - Team partnerships</li>
                <li><strong>Silver:</strong> $500K-2M - Match sponsorships</li>
                <li><strong>Bronze:</strong> $100K-500K - Event partnerships</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SponsorsPage;