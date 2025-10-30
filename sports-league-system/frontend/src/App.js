import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import TeamsPage from './pages/TeamsPage';
import PlayersPage from './pages/PlayersPage';
import MatchesPage from './pages/MatchesPage';
import MatchDetailsPage from './pages/MatchDetailsPage';
import SponsorsPage from './pages/SponsorsPage';
import TicketsPage from './pages/TicketsPage';
import BroadcastPage from './pages/BroadcastPage';
import AdminPage from './pages/AdminPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Animated Background Circles */}
        <div className="animated-circles">
          <div className="animated-circle circle-1"></div>
          <div className="animated-circle circle-2"></div>
          <div className="animated-circle circle-3"></div>
          <div className="animated-circle circle-4"></div>
          <div className="animated-circle circle-5"></div>
          <div className="animated-circle circle-6"></div>
          <div className="animated-circle circle-7"></div>
          <div className="animated-circle circle-8"></div>
          <div className="animated-circle circle-9"></div>
          <div className="animated-circle circle-10"></div>
          <div className="animated-circle circle-11"></div>
          <div className="animated-circle circle-12"></div>
        </div>
        
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/players" element={<PlayersPage />} />
            <Route path="/matches" element={<MatchesPage />} />
            <Route path="/matches/:id" element={<MatchDetailsPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/tickets" element={<TicketsPage />} />
            <Route path="/broadcast" element={<BroadcastPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;