import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { broadcastAPI } from '../services/api';

const BroadcastPage = () => {
  const [broadcasts, setBroadcasts] = useState([]);
  const [revenueSummary, setRevenueSummary] = useState([]);
  const [broadcasters, setBroadcasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [broadcastsResponse, revenueResponse, broadcastersResponse] = await Promise.all([
          broadcastAPI.getAll(),
          broadcastAPI.getRevenueSummary(),
          broadcastAPI.getBroadcasters()
        ]);
        
        setBroadcasts(broadcastsResponse.data);
        setRevenueSummary(revenueResponse.data);
        setBroadcasters(broadcastersResponse.data);
      } catch (error) {
        setError('Failed to fetch broadcast data');
        console.error('Error fetching broadcast data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading broadcast information...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Calculate total revenue and statistics
  const totalRevenue = broadcasts.reduce((sum, broadcast) => sum + parseFloat(broadcast.revenue), 0);
  const totalBroadcastingCosts = broadcasts.reduce((sum, broadcast) => sum + parseFloat(broadcast.broadcasting_rights_cost), 0);
  const averageRevenue = totalRevenue / broadcasts.length;

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Broadcasting</h1>
        <p className="page-subtitle">Broadcasting revenue and partnership information</p>
      </div>

      {/* Broadcasting Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">${totalRevenue.toLocaleString()}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">${totalBroadcastingCosts.toLocaleString()}</div>
          <div className="stat-label">Broadcasting Costs</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{broadcasters.length}</div>
          <div className="stat-label">Broadcasting Partners</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{broadcasts.length}</div>
          <div className="stat-label">Broadcast Deals</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              className={`btn ${activeTab === 'overview' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`btn ${activeTab === 'partners' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('partners')}
            >
              📺 Partners
            </button>
            <button
              className={`btn ${activeTab === 'revenue' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('revenue')}
            >
              💰 Revenue
            </button>
            <button
              className={`btn ${activeTab === 'details' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('details')}
            >
              Details
            </button>
          </div>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Revenue Distribution */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">💰 Revenue Distribution</h2>
            </div>
            <div className="card-content">
              <div className="card-grid">
                <div className="card">
                  <h4>Revenue Splits</h4>
                  <div style={{ padding: '1rem 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>Broadcaster Share:</span>
                      <strong>60%</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>League Share:</span>
                      <strong>25%</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span>Venue Share:</span>
                      <strong>15%</strong>
                    </div>
                  </div>
                </div>
                
                <div className="card">
                  <h4>Market Reach</h4>
                  <ul style={{ paddingLeft: '1rem' }}>
                    <li>Global audience: 50+ countries</li>
                    <li>Live viewership: 2.5M average</li>
                    <li>Digital streams: 800K per match</li>
                    <li>Social media reach: 10M+</li>
                  </ul>
                </div>
                
                <div className="card">
                  <h4>Coverage Types</h4>
                  <ul style={{ paddingLeft: '1rem' }}>
                    <li>Live television broadcast</li>
                    <li>Digital streaming platforms</li>
                    <li>Radio commentary</li>
                    <li>Social media highlights</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Broadcasting Partners Overview */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">📺 Broadcasting Partners</h2>
            </div>
            <div className="card-content">
              <div className="card-grid">
                {broadcasters.slice(0, 6).map(broadcaster => (
                  <div key={broadcaster.broadcaster_id} className="card">
                    <div className="image-placeholder" style={{ height: '80px' }}>
                      📺 {broadcaster.broadcaster_name}
                    </div>
                    <h4>{broadcaster.broadcaster_name}</h4>
                    <p><strong>Region:</strong> {
                      broadcaster.broadcaster_name.includes('ESPN') ? 'Americas' :
                      broadcaster.broadcaster_name.includes('Sky') ? 'Europe' :
                      broadcaster.broadcaster_name.includes('BBC') ? 'UK' :
                      broadcaster.broadcaster_name.includes('Supersport') ? 'Africa' :
                      'Global'
                    }</p>
                    <p><strong>Type:</strong> {
                      broadcaster.broadcaster_name.includes('ESPN') || broadcaster.broadcaster_name.includes('Fox') ? 'Cable TV' :
                      broadcaster.broadcaster_name.includes('BBC') ? 'Public TV' :
                      'Sports Network'
                    }</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Partners Tab */}
      {activeTab === 'partners' && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">📺 All Broadcasting Partners</h2>
          </div>
          <div className="card-content">
            <div className="table">
              <table style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Broadcaster</th>
                    <th>Region</th>
                    <th>Type</th>
                    <th>Partnership Since</th>
                    <th>Contract Value</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {broadcasters.map(broadcaster => (
                    <tr key={broadcaster.broadcaster_id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div className="image-placeholder" style={{ 
                            width: '40px', 
                            height: '40px', 
                            marginRight: '1rem',
                            fontSize: '0.8rem'
                          }}>
                            📺
                          </div>
                          <strong>{broadcaster.broadcaster_name}</strong>
                        </div>
                      </td>
                      <td>{
                        broadcaster.broadcaster_name.includes('ESPN') ? 'Americas' :
                        broadcaster.broadcaster_name.includes('Sky') ? 'Europe' :
                        broadcaster.broadcaster_name.includes('BBC') ? 'UK' :
                        broadcaster.broadcaster_name.includes('Supersport') ? 'Africa' :
                        broadcaster.broadcaster_name.includes('Fox') ? 'Americas' :
                        'Global'
                      }</td>
                      <td>{
                        broadcaster.broadcaster_name.includes('ESPN') || broadcaster.broadcaster_name.includes('Fox') ? 'Cable Sports' :
                        broadcaster.broadcaster_name.includes('BBC') ? 'Public Broadcasting' :
                        broadcaster.broadcaster_name.includes('Sky') ? 'Satellite TV' :
                        'Sports Network'
                      }</td>
                      <td>2020 (Sample)</td>
                      <td>${(Math.random() * 50 + 10).toFixed(1)}M</td>
                      <td>
                        <span style={{
                          background: '#27ae60',
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.8rem'
                        }}>
                          Active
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

      {/* Revenue Tab */}
      {activeTab === 'revenue' && (
        <>
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">💰 Revenue Summary by Broadcaster</h2>
            </div>
            <div className="card-content">
              <div className="table">
                <table style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Broadcaster</th>
                      <th>Matches Broadcast</th>
                      <th>Total Revenue</th>
                      <th>Average Revenue</th>
                      <th>Market Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {revenueSummary.map(summary => (
                      <tr key={summary.broadcaster_name}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="image-placeholder" style={{ 
                              width: '40px', 
                              height: '40px', 
                              marginRight: '1rem',
                              fontSize: '0.8rem'
                            }}>
                              📺
                            </div>
                            <strong>{summary.broadcaster_name}</strong>
                          </div>
                        </td>
                        <td>{summary.matches_broadcast}</td>
                        <td>
                          <strong>${parseFloat(summary.total_revenue).toLocaleString()}</strong>
                        </td>
                        <td>${parseFloat(summary.avg_revenue_per_match).toLocaleString()}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div style={{
                              width: `${(parseFloat(summary.total_revenue) / totalRevenue) * 100}px`,
                              height: '20px',
                              background: '#3498db',
                              borderRadius: '10px',
                              marginRight: '0.5rem'
                            }}></div>
                            <span>{((parseFloat(summary.total_revenue) / totalRevenue) * 100).toFixed(1)}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Revenue Breakdown */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">${averageRevenue.toLocaleString()}</div>
              <div className="stat-label">Average per Match</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">${(totalRevenue - totalBroadcastingCosts).toLocaleString()}</div>
              <div className="stat-label">Net Profit</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{(((totalRevenue - totalBroadcastingCosts) / totalRevenue) * 100).toFixed(1)}%</div>
              <div className="stat-label">Profit Margin</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">${(totalRevenue / 12).toLocaleString()}</div>
              <div className="stat-label">Monthly Revenue</div>
            </div>
          </div>
        </>
      )}

      {/* Details Tab */}
      {activeTab === 'details' && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">All Broadcast Details</h2>
          </div>
          <div className="card-content">
            <div className="table">
              <table style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Match</th>
                    <th>Date</th>
                    <th>Broadcaster</th>
                    <th>Revenue</th>
                    <th>Rights Cost</th>
                    <th>Venue</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {broadcasts.map(broadcast => (
                    <tr key={broadcast.broadcast_id}>
                      <td>
                        <div style={{ fontSize: '0.9rem' }}>
                          <strong>{broadcast.home_team} vs {broadcast.away_team}</strong>
                        </div>
                      </td>
                      <td>{new Date(broadcast.match_date).toLocaleDateString()}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div className="image-placeholder" style={{ 
                            width: '30px', 
                            height: '30px', 
                            marginRight: '0.5rem',
                            fontSize: '0.6rem'
                          }}>
                            📺
                          </div>
                          <span>{broadcast.broadcaster_name}</span>
                        </div>
                      </td>
                      <td>
                        <strong style={{ color: '#27ae60' }}>
                          ${parseFloat(broadcast.revenue).toLocaleString()}
                        </strong>
                      </td>
                      <td>
                        <span style={{ color: '#e74c3c' }}>
                          ${parseFloat(broadcast.broadcasting_rights_cost).toLocaleString()}
                        </span>
                      </td>
                      <td>{broadcast.venue_name}</td>
                      <td>
                        <Link 
                          to={`/matches/${broadcast.match_id}`} 
                          className="btn btn-primary"
                          style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem' }}
                        >
                          View Match
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Broadcasting Technology */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">🎥 Broadcasting Technology</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div>
              <h4>Production Quality</h4>
              <ul>
                <li>4K Ultra HD broadcast capability</li>
                <li>16 camera angles per match</li>
                <li>Slow-motion replay systems</li>
                <li>Advanced graphics and statistics</li>
                <li>Multi-language commentary</li>
              </ul>
            </div>
            <div>
              <h4>Distribution Channels</h4>
              <ul>
                <li>Satellite television networks</li>
                <li>Cable TV providers</li>
                <li>Streaming platforms</li>
                <li>Mobile applications</li>
                <li>Radio broadcasting</li>
              </ul>
            </div>
            <div>
              <h4>Digital Innovation</h4>
              <ul>
                <li>Interactive viewing features</li>
                <li>Real-time statistics overlay</li>
                <li>Social media integration</li>
                <li>Virtual reality experiences</li>
                <li>Fan engagement tools</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Future Broadcasting Plans */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Future Broadcasting</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div className="card">
              <h4>2025 Expansion</h4>
              <p>New broadcasting partnerships in Asia and South America to expand global reach.</p>
              <ul>
                <li>Target: 75+ countries</li>
                <li>Expected revenue increase: 40%</li>
                <li>New streaming partnerships</li>
              </ul>
            </div>
            <div className="card">
              <h4>Technology Upgrades</h4>
              <p>Investment in next-generation broadcasting technology and viewer experience.</p>
              <ul>
                <li>8K resolution broadcasts</li>
                <li>AI-powered highlights</li>
                <li>Enhanced mobile experience</li>
              </ul>
            </div>
            <div className="card">
              <h4>Digital Rights</h4>
              <p>Expanding digital and streaming rights to reach younger audiences.</p>
              <ul>
                <li>Social media clips</li>
                <li>Podcast partnerships</li>
                <li>YouTube highlights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BroadcastPage;