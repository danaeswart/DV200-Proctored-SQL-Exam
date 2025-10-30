import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Teams API
export const teamsAPI = {
  getAll: () => api.get('/teams'),
  getById: (id) => api.get(`/teams/${id}`),
  getSponsors: (id) => api.get(`/teams/${id}/sponsors`),
  getPlayers: (id) => api.get(`/teams/${id}/players`),
  getMatches: (id) => api.get(`/teams/${id}/matches`),
};

// Players API
export const playersAPI = {
  getAll: () => api.get('/players'),
  getById: (id) => api.get(`/players/${id}`),
  getStats: (id) => api.get(`/players/${id}/stats`),
  getPerformance: (id) => api.get(`/players/${id}/performance`),
};

// Matches API
export const matchesAPI = {
  getAll: () => api.get('/matches'),
  getById: (id) => api.get(`/matches/${id}`),
  getUpcoming: () => api.get('/matches/upcoming'),
  getDetails: (id) => api.get(`/matches/${id}/details`),
  getStats: (id) => api.get(`/matches/${id}/stats`),
};

// Sponsors API
export const sponsorsAPI = {
  getAll: () => api.get('/sponsors'),
  getById: (id) => api.get(`/sponsors/${id}`),
  getTeams: (id) => api.get(`/sponsors/${id}/teams`),
  getMatches: (id) => api.get(`/sponsors/${id}/matches`),
};

// Tickets API
export const ticketsAPI = {
  getAll: () => api.get('/tickets'),
  getByFan: (fanId) => api.get(`/tickets/fan/${fanId}`),
  getByMatch: (matchId) => api.get(`/tickets/match/${matchId}`),
  getFans: () => api.get('/tickets/fans'),
};

// Broadcast API
export const broadcastAPI = {
  getAll: () => api.get('/broadcast'),
  getRevenueSummary: () => api.get('/broadcast/revenue-summary'),
  getBroadcasters: () => api.get('/broadcast/broadcasters'),
  getByMatch: (matchId) => api.get(`/broadcast/match/${matchId}`),
};

// Venues API
export const venuesAPI = {
  getAll: () => api.get('/venues'),
  getById: (id) => api.get(`/venues/${id}`),
};

// Statistics API
export const statisticsAPI = {
  getTopPlayers: () => api.get('/statistics/top-players'),
  getOverview: () => api.get('/statistics/overview'),
};

export default api;