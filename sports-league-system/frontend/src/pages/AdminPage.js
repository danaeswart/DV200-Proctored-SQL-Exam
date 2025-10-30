import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminPage = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [loginStatus, setLoginStatus] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  
  // Data states
  const [teams, setTeams] = useState([]);
  const [venues, setVenues] = useState([]);
  const [players, setPlayers] = useState([]);
  
  // Form states for adding new items
  const [newPlayer, setNewPlayer] = useState({
    player_name: '',
    position: '',
    age: '',
    nationality: ''
  });
  
  const [newMatch, setNewMatch] = useState({
    home_team_id: '',
    away_team_id: '',
    venue_id: '',
    referee_id: '',
    match_date: ''
  });
  
  const [newTeam, setNewTeam] = useState({
    team_name: '',
    coach_name: '',
    city: '',
    country: ''
  });
  
  const [message, setMessage] = useState('');

  // Load data when logged in
  useEffect(() => {
    if (loginStatus) {
      loadData();
    }
  }, [loginStatus]);

  const loadData = async () => {
    try {
      const [teamsRes, venuesRes, playersRes] = await Promise.all([
        api.getTeams(),
        api.getVenues(),
        api.getPlayers()
      ]);
      setTeams(teamsRes.data);
      setVenues(venuesRes.data);
      setPlayers(playersRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      setMessage('Error loading data');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple demo login (in real app, this would be secure)
    if (credentials.username === 'admin' && credentials.password === 'password') {
      setLoginStatus(true);
    } else {
      alert('Invalid credentials. Use username: admin, password: password');
    }
  };

  const handleAddPlayer = async (e) => {
    e.preventDefault();
    try {
      await api.post('/players', newPlayer);
      setMessage('Player added successfully!');
      setNewPlayer({ player_name: '', position: '', age: '', nationality: '' });
      loadData(); // Refresh data
    } catch (error) {
      console.error('Error adding player:', error);
      setMessage('Error adding player');
    }
  };

  const handleAddMatch = async (e) => {
    e.preventDefault();
    try {
      await api.post('/matches', newMatch);
      setMessage('Match scheduled successfully!');
      setNewMatch({ home_team_id: '', away_team_id: '', venue_id: '', referee_id: '', match_date: '' });
    } catch (error) {
      console.error('Error scheduling match:', error);
      setMessage('Error scheduling match');
    }
  };

  const handleAddTeam = async (e) => {
    e.preventDefault();
    try {
      await api.post('/teams', newTeam);
      setMessage('Team added successfully!');
      setNewTeam({ team_name: '', coach_name: '', city: '', country: '' });
      loadData(); // Refresh data
    } catch (error) {
      console.error('Error adding team:', error);
      setMessage('Error adding team');
    }
  };

  if (!loginStatus) {
    return (
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Admin Login</h1>
          <p className="page-subtitle">Please login to access the administration panel</p>
        </div>

        <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <div className="card-header">
            <h2 className="card-title">Login Required</h2>
          </div>
          <div className="card-content">
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Username:</label>
                <input
                  type="text"
                  className="form-input"
                  value={credentials.username}
                  onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                  placeholder="Enter username"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Password:</label>
                <input
                  type="password"
                  className="form-input"
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  placeholder="Enter password"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Login
              </button>
            </form>
            
            <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4>Demo Credentials:</h4>
              <p><strong>Username:</strong> admin</p>
              <p><strong>Password:</strong> password</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container admin-page">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Manage the Sports League System</p>
        <button 
          className="btn btn-secondary" 
          onClick={() => setLoginStatus(false)}
          style={{ marginTop: '1rem' }}
        >
          Logout
        </button>
      </div>

      {/* Admin Navigation */}
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              className={`btn ${activeSection === 'overview' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveSection('overview')}
            >
              Overview
            </button>
            <button
              className={`btn ${activeSection === 'matches' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveSection('matches')}
            >
              Matches
            </button>
            <button
              className={`btn ${activeSection === 'players' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveSection('players')}
            >
              Players
            </button>
            <button
              className={`btn ${activeSection === 'teams' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveSection('teams')}
            >
              Teams
            </button>
            <button
              className={`btn ${activeSection === 'contracts' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveSection('contracts')}
            >
              Contracts
            </button>
            <button
              className={`btn ${activeSection === 'system' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveSection('system')}
            >
              System
            </button>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      {activeSection === 'overview' && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{teams.length}</div>
              <div className="stat-label">Teams</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{players.length}</div>
              <div className="stat-label">Active Players</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{venues.length}</div>
              <div className="stat-label">Venues</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">Live</div>
              <div className="stat-label">System Status</div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">System Status</h2>
            </div>
            <div className="card-content">
              <div className="card-grid">
                <div className="card">
                  <h4>Database Health</h4>
                  <div style={{ color: '#27ae60', fontWeight: 'bold', marginBottom: '1rem' }}>
                    ✅ All systems operational
                  </div>
                  <ul>
                    <li>MySQL Connection: Active</li>
                    <li>API Endpoints: Responding</li>
                    <li>Data Integrity: Verified</li>
                    <li>Last Backup: Today 02:00 AM</li>
                  </ul>
                </div>
                
                <div className="card">
                  <h4>Recent Activity</h4>
                  <ul>
                    <li>Match added: Orlando Pirates vs Mamelodi Sundowns</li>
                    <li>Player contract updated: John Smith</li>
                    <li>New sponsor registered: Sony Electronics</li>
                    <li>Ticket sales: 4 tickets sold today</li>
                  </ul>
                </div>
                
                <div className="card">
                  <h4>Pending Tasks</h4>
                  <ul>
                    <li>Schedule referee assignments</li>
                    <li>Update broadcasting schedules</li>
                    <li>Review player statistics</li>
                    <li>Process sponsor payments</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Matches Management */}
      {activeSection === 'matches' && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Match Management</h2>
            <button className="btn btn-primary">+ Add New Match</button>
          </div>
          <div className="card-content">
            <div className="card-grid">
              <div className="card">
                <h4>Schedule New Match</h4>
                {message && (
                  <div className={message.includes('Error') ? 'error' : 'success'}>
                    {message}
                  </div>
                )}
                <form onSubmit={handleAddMatch}>
                  <div className="form-group">
                    <label className="form-label">Home Team:</label>
                    <select 
                      className="form-input"
                      value={newMatch.home_team_id}
                      onChange={(e) => setNewMatch({...newMatch, home_team_id: e.target.value})}
                      required
                    >
                      <option value="">Select Home Team</option>
                      {teams.map(team => (
                        <option key={team.team_id} value={team.team_id}>
                          {team.team_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Away Team:</label>
                    <select 
                      className="form-input"
                      value={newMatch.away_team_id}
                      onChange={(e) => setNewMatch({...newMatch, away_team_id: e.target.value})}
                      required
                    >
                      <option value="">Select Away Team</option>
                      {teams.map(team => (
                        <option key={team.team_id} value={team.team_id}>
                          {team.team_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Date:</label>
                    <input 
                      type="datetime-local" 
                      className="form-input"
                      value={newMatch.match_date}
                      onChange={(e) => setNewMatch({...newMatch, match_date: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Venue:</label>
                    <select 
                      className="form-input"
                      value={newMatch.venue_id}
                      onChange={(e) => setNewMatch({...newMatch, venue_id: e.target.value})}
                      required
                    >
                      <option value="">Select Venue</option>
                      {venues.map(venue => (
                        <option key={venue.venue_id} value={venue.venue_id}>
                          {venue.venue_name} - {venue.venue_city}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Referee ID:</label>
                    <input
                      type="number"
                      className="form-input"
                      placeholder="Enter referee ID"
                      value={newMatch.referee_id}
                      onChange={(e) => setNewMatch({...newMatch, referee_id: e.target.value})}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success">Schedule Match</button>
                </form>
              </div>
              
              <div className="card">
                <h4>Match Operations</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button className="btn btn-primary">Update Match Results</button>
                  <button className="btn btn-secondary">Assign Referees</button>
                  <button className="btn btn-secondary">Manage Venues</button>
                  <button className="btn btn-secondary">Set Ticket Prices</button>
                  <button className="btn btn-secondary">Broadcasting Rights</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Players Management */}
      {activeSection === 'players' && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Player Management</h2>
            <button className="btn btn-primary">+ Add New Player</button>
          </div>
          <div className="card-content">
            <div className="card-grid">
              <div className="card">
                <h4>Add New Player</h4>
                {message && (
                  <div className={message.includes('Error') ? 'error' : 'success'}>
                    {message}
                  </div>
                )}
                <form onSubmit={handleAddPlayer}>
                  <div className="form-group">
                    <label className="form-label">Player Name:</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Enter full name"
                      value={newPlayer.player_name}
                      onChange={(e) => setNewPlayer({...newPlayer, player_name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Position:</label>
                    <select 
                      className="form-input"
                      value={newPlayer.position}
                      onChange={(e) => setNewPlayer({...newPlayer, position: e.target.value})}
                      required
                    >
                      <option value="">Select Position</option>
                      <option value="Forward">Forward</option>
                      <option value="Midfielder">Midfielder</option>
                      <option value="Defender">Defender</option>
                      <option value="Goalkeeper">Goalkeeper</option>
                      <option value="Striker">Striker</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Age:</label>
                    <input 
                      type="number" 
                      className="form-input" 
                      placeholder="Player age"
                      value={newPlayer.age}
                      onChange={(e) => setNewPlayer({...newPlayer, age: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nationality:</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Country"
                      value={newPlayer.nationality}
                      onChange={(e) => setNewPlayer({...newPlayer, nationality: e.target.value})}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success">Add Player</button>
                </form>
              </div>
              
              <div className="card">
                <h4>Player Operations</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button className="btn btn-primary">Update Player Stats</button>
                  <button className="btn btn-secondary">Transfer Players</button>
                  <button className="btn btn-secondary">Injury Management</button>
                  <button className="btn btn-secondary">Performance Reviews</button>
                  <button className="btn btn-secondary">Medical Records</button>
                </div>
                
                <div style={{ marginTop: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                  <strong>Recent Player Updates:</strong>
                  <ul style={{ margin: '0.5rem 0 0 1rem', fontSize: '0.9rem' }}>
                    <li>John Smith - Goals updated</li>
                    <li>Carlos Ruiz - New contract signed</li>
                    <li>Takumi Ito - Position changed</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Teams Management */}
      {activeSection === 'teams' && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Team Management</h2>
            <button className="btn btn-primary">+ Add New Team</button>
          </div>
          <div className="card-content">
            <div className="card-grid">
              <div className="card">
                <h4>Add New Team</h4>
                {message && (
                  <div className={message.includes('Error') ? 'error' : 'success'}>
                    {message}
                  </div>
                )}
                <form onSubmit={handleAddTeam}>
                  <div className="form-group">
                    <label className="form-label">Team Name:</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Enter team name"
                      value={newTeam.team_name}
                      onChange={(e) => setNewTeam({...newTeam, team_name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Coach Name:</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Enter coach name"
                      value={newTeam.coach_name}
                      onChange={(e) => setNewTeam({...newTeam, coach_name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City:</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Team city"
                      value={newTeam.city}
                      onChange={(e) => setNewTeam({...newTeam, city: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Country:</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="Team country"
                      value={newTeam.country}
                      onChange={(e) => setNewTeam({...newTeam, country: e.target.value})}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success">Add Team</button>
                </form>
              </div>
              
              <div className="card">
                <h4>Current Teams</h4>
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {teams.map(team => (
                    <div key={team.team_id} style={{ padding: '0.75rem', margin: '0.5rem 0', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
                      <h5 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>{team.team_name}</h5>
                      <p style={{ margin: '0', fontSize: '0.9rem', color: '#6c757d' }}>
                        <strong>Coach:</strong> {team.coach_name} <br/>
                        <strong>Location:</strong> {team.city}, {team.country}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contracts Management */}
      {activeSection === 'contracts' && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Contract Management</h2>
            <button className="btn btn-primary">+ New Contract</button>
          </div>
          <div className="card-content">
            <div className="card-grid">
              <div className="card">
                <h4>Create New Contract</h4>
                <form>
                  <div className="form-group">
                    <label className="form-label">Player:</label>
                    <select className="form-input">
                      <option>John Smith</option>
                      <option>Carlos Ruiz</option>
                      <option>Michael Johnson</option>
                      <option>Takumi Ito</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Team:</label>
                    <select className="form-input">
                      <option>Orlando Pirates</option>
                      <option>Mamelodi Sundowns</option>
                      <option>Real Madrid</option>
                      <option>Manchester United</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Start Date:</label>
                    <input type="date" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Date:</label>
                    <input type="date" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Salary ($):</label>
                    <input type="number" className="form-input" placeholder="Annual salary" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Bonus ($):</label>
                    <input type="number" className="form-input" placeholder="Performance bonus" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Performance Clause:</label>
                    <textarea className="form-input" rows="3" placeholder="Special conditions"></textarea>
                  </div>
                  <button type="submit" className="btn btn-success">Create Contract</button>
                </form>
              </div>
              
              <div className="card">
                <h4>Contract Analytics</h4>
                <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <div className="stat-card">
                    <div className="stat-number">5</div>
                    <div className="stat-label">Active Contracts</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">$280K</div>
                    <div className="stat-label">Total Salaries</div>
                  </div>
                </div>
                
                <div style={{ marginTop: '1rem' }}>
                  <strong>Expiring Soon:</strong>
                  <ul style={{ margin: '0.5rem 0', paddingLeft: '1rem' }}>
                    <li>Daniel Brown - Dec 2024</li>
                    <li>John Smith - Dec 2024</li>
                  </ul>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                  <button className="btn btn-secondary">Renewal Alerts</button>
                  <button className="btn btn-secondary">Salary Reports</button>
                  <button className="btn btn-secondary">Contract Templates</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Management */}
      {activeSection === 'system' && (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">System Management</h2>
          </div>
          <div className="card-content">
            <div className="card-grid">
              <div className="card">
                <h4>Database Operations</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button className="btn btn-primary">Backup Database</button>
                  <button className="btn btn-secondary">Run Data Integrity Check</button>
                  <button className="btn btn-secondary">Optimize Tables</button>
                  <button className="btn btn-secondary">Export Reports</button>
                </div>
                
                <div style={{ marginTop: '1rem', padding: '1rem', background: '#e8f5e8', borderRadius: '8px' }}>
                  <strong>Last Backup:</strong> Today 02:00 AM<br/>
                  <strong>Database Size:</strong> 45.2 MB<br/>
                  <strong>Status:</strong> Healthy
                </div>
              </div>
              
              <div className="card">
                <h4>User Management</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button className="btn btn-primary">Add Admin User</button>
                  <button className="btn btn-secondary">Reset Passwords</button>
                  <button className="btn btn-secondary">View Access Logs</button>
                  <button className="btn btn-secondary">Permissions</button>
                </div>
                
                <div style={{ marginTop: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                  <strong>Active Sessions:</strong> 1<br/>
                  <strong>Last Login:</strong> Now<br/>
                  <strong>Failed Attempts:</strong> 0
                </div>
              </div>
              
              <div className="card">
                <h4>System Settings</h4>
                <form>
                  <div className="form-group">
                    <label className="form-label">League Name:</label>
                    <input type="text" className="form-input" value="International Sports League" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Current Season:</label>
                    <input type="text" className="form-input" value="2024-2025" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Default Currency:</label>
                    <select className="form-input">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-success">Save Settings</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Quick Actions</h2>
        </div>
        <div className="card-content">
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary">Generate Match Report</button>
            <button className="btn btn-primary">Update Player Stats</button>
            <button className="btn btn-primary">Process Payments</button>
            <button className="btn btn-secondary">Send Notifications</button>
            <button className="btn btn-secondary">Backup System</button>
            <button className="btn btn-secondary">View Analytics</button>
          </div>
        </div>
      </div>

      {/* System Logs */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent System Logs</h2>
        </div>
        <div className="card-content">
          <div style={{ background: '#2c3e50', color: '#ecf0f1', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.9rem' }}>
            <div>[2024-10-29 14:30:15] INFO: Admin user logged in</div>
            <div>[2024-10-29 14:25:32] INFO: Match details updated for match_id: 1</div>
            <div>[2024-10-29 14:20:45] INFO: Player statistics synchronized</div>
            <div>[2024-10-29 14:15:22] INFO: Database backup completed successfully</div>
            <div>[2024-10-29 14:10:18] INFO: New ticket purchased by fan_id: 2</div>
            <div>[2024-10-29 14:05:33] INFO: Broadcasting schedule updated</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;