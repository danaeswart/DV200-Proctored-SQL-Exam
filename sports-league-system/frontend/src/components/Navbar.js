import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Sports League System
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/teams">Teams</Link></li>
          <li><Link to="/players">Players</Link></li>
          <li><Link to="/matches">Matches</Link></li>
          <li><Link to="/sponsors">Sponsors</Link></li>
          <li><Link to="/tickets">Tickets</Link></li>
          <li><Link to="/broadcast">Broadcast</Link></li>
          <li><Link to="/admin">Admin</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;