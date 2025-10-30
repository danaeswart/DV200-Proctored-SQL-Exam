import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ticketsAPI } from '../services/api';

const TicketsPage = () => {
  const [tickets, setTickets] = useState([]);
  const [fans, setFans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFan, setSelectedFan] = useState('');
  const [fanTickets, setFanTickets] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ticketsResponse, fansResponse] = await Promise.all([
          ticketsAPI.getAll(),
          ticketsAPI.getFans()
        ]);
        
        setTickets(ticketsResponse.data);
        setFans(fansResponse.data);
      } catch (error) {
        setError('Failed to fetch tickets data');
        console.error('Error fetching tickets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleFanChange = async (fanId) => {
    setSelectedFan(fanId);
    if (fanId) {
      try {
        const response = await ticketsAPI.getByFan(fanId);
        setFanTickets(response.data);
      } catch (error) {
        console.error('Error fetching fan tickets:', error);
        setFanTickets([]);
      }
    } else {
      setFanTickets([]);
    }
  };

  if (loading) {
    return <div className="loading">Loading tickets...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Calculate statistics
  const totalRevenue = tickets.reduce((sum, ticket) => sum + parseFloat(ticket.price), 0);
  const averagePrice = totalRevenue / tickets.length;
  const uniqueMatches = new Set(tickets.map(t => t.match_id)).size;

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Tickets</h1>
        <p className="page-subtitle">View purchased tickets and fan information</p>
      </div>

      {/* Ticket Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{tickets.length}</div>
          <div className="stat-label">Total Tickets</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{fans.length}</div>
          <div className="stat-label">Registered Fans</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">${totalRevenue.toLocaleString()}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{uniqueMatches}</div>
          <div className="stat-label">Matches with Tickets</div>
        </div>
      </div>

      {/* Fan Ticket Lookup */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">🔍 Fan Ticket Lookup</h2>
        </div>
        <div className="card-content">
          <div className="form-group">
            <label className="form-label">Select Fan:</label>
            <select 
              className="form-input" 
              value={selectedFan} 
              onChange={(e) => handleFanChange(e.target.value)}
            >
              <option value="">-- Select a fan --</option>
              {fans.map(fan => (
                <option key={fan.fan_id} value={fan.fan_id}>
                  {fan.fan_name} ({fan.email})
                </option>
              ))}
            </select>
          </div>
          
          {fanTickets.length > 0 && (
            <div style={{ marginTop: '2rem' }}>
              <h3>Tickets for {fans.find(f => f.fan_id == selectedFan)?.fan_name}</h3>
              <div className="table">
                <table style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Match</th>
                      <th>Date</th>
                      <th>Venue</th>
                      <th>Seat</th>
                      <th>Price</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fanTickets.map(ticket => (
                      <tr key={ticket.ticket_id}>
                        <td>{ticket.home_team} vs {ticket.away_team}</td>
                        <td>{new Date(ticket.match_date).toLocaleDateString()}</td>
                        <td>{ticket.venue_name}, {ticket.venue_city}</td>
                        <td>
                          <span style={{
                            background: '#3498db',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            fontSize: '0.9rem'
                          }}>
                            {ticket.seat_number}
                          </span>
                        </td>
                        <td>${parseFloat(ticket.price).toFixed(2)}</td>
                        <td>
                          <span style={{
                            background: new Date(ticket.match_date) >= new Date() ? '#f39c12' : '#27ae60',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            fontSize: '0.8rem'
                          }}>
                            {new Date(ticket.match_date) >= new Date() ? 'Upcoming' : 'Used'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* All Tickets */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">🎫 All Purchased Tickets</h2>
        </div>
        <div className="card-content">
          <div className="table">
            <table style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Fan</th>
                  <th>Match</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th>Seat</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map(ticket => (
                  <tr key={ticket.ticket_id}>
                    <td>#{ticket.ticket_id}</td>
                    <td>
                      <div>
                        <strong>{ticket.fan_name}</strong>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#7f8c8d' }}>
                          {ticket.email}
                        </p>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.9rem' }}>
                        <strong>{ticket.home_team} vs {ticket.away_team}</strong>
                      </div>
                    </td>
                    <td>{new Date(ticket.match_date).toLocaleDateString()}</td>
                    <td>
                      <div>
                        <strong>{ticket.venue_name}</strong>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#7f8c8d' }}>
                          {ticket.venue_city}
                        </p>
                      </div>
                    </td>
                    <td>
                      <span style={{
                        background: '#3498db',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.9rem',
                        fontWeight: 'bold'
                      }}>
                        {ticket.seat_number}
                      </span>
                    </td>
                    <td>
                      <strong>${parseFloat(ticket.price).toFixed(2)}</strong>
                    </td>
                    <td>
                      <span style={{
                        background: new Date(ticket.match_date) >= new Date() ? '#f39c12' : '#27ae60',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '0.8rem'
                      }}>
                        {new Date(ticket.match_date) >= new Date() ? 'Valid' : 'Used'}
                      </span>
                    </td>
                    <td>
                      <Link 
                        to={`/matches/${ticket.match_id}`} 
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

      {/* Fan Statistics */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Fan Information</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            {fans.map(fan => {
              const fanTicketCount = tickets.filter(t => t.fan_id === fan.fan_id).length;
              const fanTotalSpent = tickets
                .filter(t => t.fan_id === fan.fan_id)
                .reduce((sum, ticket) => sum + parseFloat(ticket.price), 0);
              
              return (
                <div key={fan.fan_id} className="card">
                  <div className="card-header">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div className="player-avatar" style={{ 
                        background: '#9b59b6',
                        marginRight: '1rem'
                      }}>
                        {fan.fan_name.split(' ').map(name => name[0]).join('')}
                      </div>
                      <div>
                        <h3 className="card-title">{fan.fan_name}</h3>
                        <p style={{ margin: 0, color: '#7f8c8d' }}>{fan.email}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card-content">
                    <p><strong>Fan ID:</strong> {fan.fan_id}</p>
                    <p><strong>Tickets Purchased:</strong> {fanTicketCount}</p>
                    <p><strong>Total Spent:</strong> ${fanTotalSpent.toFixed(2)}</p>
                    <p><strong>Average per Ticket:</strong> ${fanTicketCount > 0 ? (fanTotalSpent / fanTicketCount).toFixed(2) : '0.00'}</p>
                  </div>
                  
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleFanChange(fan.fan_id)}
                  >
                    View Tickets
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ticket Pricing Information */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">💰 Ticket Pricing</h2>
        </div>
        <div className="card-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">${Math.min(...tickets.map(t => parseFloat(t.price))).toFixed(0)}</div>
              <div className="stat-label">Lowest Price</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">${Math.max(...tickets.map(t => parseFloat(t.price))).toFixed(0)}</div>
              <div className="stat-label">Highest Price</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">${averagePrice.toFixed(0)}</div>
              <div className="stat-label">Average Price</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{(tickets.length / uniqueMatches).toFixed(1)}</div>
              <div className="stat-label">Avg Tickets/Match</div>
            </div>
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <h4>Seating Categories</h4>
            <div className="card-grid">
              <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <strong>Premium Seats ($60-$70)</strong>
                <p>Best view, closest to action, includes refreshments</p>
              </div>
              <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <strong>Standard Seats ($50-$60)</strong>
                <p>Good view, standard stadium seating</p>
              </div>
              <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <strong>Economy Seats ($45-$50)</strong>
                <p>Upper level seating, budget-friendly option</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Purchase Information */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">🛒 How to Purchase Tickets</h2>
        </div>
        <div className="card-content">
          <div className="card-grid">
            <div>
              <h4>Online Purchase</h4>
              <ul>
                <li>Visit our official website</li>
                <li>Select match and seating preference</li>
                <li>Complete secure payment</li>
                <li>Receive digital tickets via email</li>
              </ul>
              <button className="btn btn-primary">Buy Tickets Online</button>
            </div>
            <div>
              <h4>Box Office</h4>
              <ul>
                <li>Visit stadium box office</li>
                <li>Open Monday-Friday 9AM-5PM</li>
                <li>Cash and card payments accepted</li>
                <li>No additional booking fees</li>
              </ul>
              <button className="btn btn-secondary">Find Box Office</button>
            </div>
            <div>
              <h4>Group Bookings</h4>
              <ul>
                <li>Special rates for 10+ tickets</li>
                <li>Corporate packages available</li>
                <li>Hospitality options included</li>
                <li>Dedicated support team</li>
              </ul>
              <button className="btn btn-success">Group Enquiry</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketsPage;