const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'international_sports_league'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Routes
const teamsRouter = require('./routes/teams');
const playersRouter = require('./routes/players');
const matchesRouter = require('./routes/matches');
const sponsorsRouter = require('./routes/sponsors');
const ticketsRouter = require('./routes/tickets');
const broadcastRouter = require('./routes/broadcast');
const venuesRouter = require('./routes/venues');
const statisticsRouter = require('./routes/statistics');
const contractsRouter = require('./routes/contracts');

app.use('/api/teams', teamsRouter(db));
app.use('/api/players', playersRouter(db));
app.use('/api/matches', matchesRouter(db));
app.use('/api/sponsors', sponsorsRouter(db));
app.use('/api/tickets', ticketsRouter(db));
app.use('/api/broadcast', broadcastRouter(db));
app.use('/api/venues', venuesRouter(db));
app.use('/api/statistics', statisticsRouter(db));
app.use('/api/contracts', contractsRouter(db));

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Sports League System API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});