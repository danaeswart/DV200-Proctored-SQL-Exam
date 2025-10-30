# Sports League System

A comprehensive full-stack web application for managing an international sports league, built with React.js frontend and Node.js/Express backend connected to your existing MySQL database.

## Features

### Frontend Pages
- **HomePage** – Overview, upcoming matches, league statistics
- **TeamsPage** – List all teams with details, sponsors, and players
- **PlayersPage** – Player profiles, statistics, and contract information
- **MatchesPage** – Complete match schedule, results, and venue information
- **MatchDetailsPage** – Detailed match view with sponsors and statistics
- **SponsorsPage** – Sponsor information and funded teams
- **TicketsPage** – Fan ticket purchases and management
- **BroadcastPage** – Broadcasting revenue and partner information
- **AdminPage** – Management dashboard with authentication

### Backend API
- RESTful API endpoints for all database entities
- Integration with existing stored procedures (`match_details`, `player_stats`, `team_sponsors`)
- Support for all database triggers and constraints
- MySQL connection with proper error handling

### Key Features
- Responsive design with modern CSS
- Interactive data visualization
- Real-time statistics and analytics
- Search and filtering capabilities
- Admin authentication and management tools
- Full CRUD operations support

## Technology Stack

### Frontend
- React.js 18+
- React Router for navigation
- Axios for API calls
- Modern CSS with Flexbox/Grid
- Responsive design

### Backend
- Node.js with Express.js
- MySQL2 for database connectivity
- CORS enabled for cross-origin requests
- Environment-based configuration
- RESTful API architecture

## Database Integration

The application integrates seamlessly with your existing MySQL database (`international_sports_league`) including:

- **Tables**: team, player, contract, league_match, statistics, sponsor, ticket, broadcast, venue, referee, fan, broadcaster
- **Stored Procedures**: `match_details()`, `player_stats()`, `team_sponsors()`
- **Triggers**: `prevent_double_booking`, `default_salary`, `update_team_goals`
- **Foreign Key Relationships**: All existing constraints maintained

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL server running
- Your existing `international_sports_league` database

### Backend Setup

1. Navigate to the backend directory:
```bash
cd sports-league-system/backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=international_sports_league
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd sports-league-system/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Teams
- `GET /api/teams` - Get all teams
- `GET /api/teams/:id` - Get team by ID
- `GET /api/teams/:id/sponsors` - Get team sponsors
- `GET /api/teams/:id/players` - Get team players
- `GET /api/teams/:id/matches` - Get team matches

### Players
- `GET /api/players` - Get all players
- `GET /api/players/:id` - Get player by ID
- `GET /api/players/:id/stats` - Get player statistics (uses stored procedure)
- `GET /api/players/:id/performance` - Get player performance history

### Matches
- `GET /api/matches` - Get all matches
- `GET /api/matches/upcoming` - Get upcoming matches
- `GET /api/matches/:id` - Get match by ID
- `GET /api/matches/:id/details` - Get match details (uses stored procedure)
- `GET /api/matches/:id/stats` - Get match statistics

### Sponsors
- `GET /api/sponsors` - Get all sponsors
- `GET /api/sponsors/:id/teams` - Get sponsored teams
- `GET /api/sponsors/:id/matches` - Get sponsored matches

### Tickets
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/fans` - Get all fans
- `GET /api/tickets/fan/:fanId` - Get tickets by fan
- `GET /api/tickets/match/:matchId` - Get tickets by match

### Broadcast
- `GET /api/broadcast` - Get all broadcast records
- `GET /api/broadcast/revenue-summary` - Get revenue summary by broadcaster
- `GET /api/broadcast/broadcasters` - Get all broadcasters

### Venues & Statistics
- `GET /api/venues` - Get all venues
- `GET /api/statistics/top-players` - Get top performing players
- `GET /api/statistics/overview` - Get league overview statistics

## Project Structure

```
sports-league-system/
├── backend/
│   ├── routes/
│   │   ├── teams.js
│   │   ├── players.js
│   │   ├── matches.js
│   │   ├── sponsors.js
│   │   ├── tickets.js
│   │   ├── broadcast.js
│   │   ├── venues.js
│   │   └── statistics.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── TeamsPage.js
│   │   │   ├── PlayersPage.js
│   │   │   ├── MatchesPage.js
│   │   │   ├── MatchDetailsPage.js
│   │   │   ├── SponsorsPage.js
│   │   │   ├── TicketsPage.js
│   │   │   ├── BroadcastPage.js
│   │   │   └── AdminPage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
└── README.md
```

## Demo Credentials

For the Admin page demo:
- **Username**: admin
- **Password**: password

## Features Showcase

### Homepage
- League statistics overview
- Upcoming matches display
- Quick navigation to all sections
- Modern responsive design

### Teams Page
- Teams grouped by country
- Team details with logos and statistics
- Sponsor and player information links
- Interactive team cards

### Players Page
- Filter players by position
- Detailed player profiles with contracts
- Statistics and performance tracking
- Salary and bonus information

### Matches Page
- Complete match schedule
- Upcoming vs completed matches
- Venue information and referee details
- Interactive match cards with results

### Match Details Page
- Comprehensive match information
- Player statistics and performance
- Sponsor and broadcasting details
- Timeline for completed matches

### Sponsors Page
- Sponsors grouped by industry
- Detailed partnership information
- Teams and matches sponsored
- Interactive sponsor selection

### Tickets Page
- Fan ticket management
- Pricing information and seating
- Purchase history and status
- Fan lookup functionality

### Broadcast Page
- Revenue analytics and summaries
- Broadcasting partner information
- Technology and distribution details
- Future expansion plans

### Admin Page
- Secure login system
- Complete management dashboard
- System health monitoring
- Database operations and reporting

## Database Integration Notes

This application works with your existing database structure and includes:

1. **Stored Procedures**: Fully integrated with `match_details`, `player_stats`, and `team_sponsors` procedures
2. **Triggers**: Respects all existing triggers including venue booking prevention and automatic salary defaults
3. **Data Integrity**: Maintains all foreign key relationships and constraints
4. **Performance**: Optimized queries for complex joins across multiple tables

## Development Notes

- The frontend uses proxy configuration to connect to the backend API
- All API calls include proper error handling and loading states
- The design is fully responsive and works on all device sizes
- Sample data is displayed where the database might have limited records
- The admin interface provides full CRUD capabilities for system management

## Future Enhancements

- Real-time match updates with WebSocket integration
- Advanced analytics and reporting features
- Mobile app development
- Integration with external sports data APIs
- Enhanced security and user authentication
- Payment processing for ticket sales

## Support

For technical support or questions about the Sports League System, please refer to the comprehensive documentation and code comments throughout the application.