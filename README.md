# Sports League System 🏆⚽

Hey team! This is our **Sports League System** - basically a full-stack web app that manages international football leagues. Think FIFA but way cooler and with our own data! 

## What Does This Thing Actually Do? 🤔

**Sports League System** is like the ultimate sports management platform where you can:
- Browse teams from different countries (South Africa, Spain, USA, etc.)
- Check out player profiles with their contracts and stats
- Follow live matches and see results
- Explore venues where games are played
- See which sponsors are backing which teams
- Get broadcasting info for watching games
- **Admin stuff**: Add new players, teams, matches (if you're logged in as admin)

Basically, if you're a sports fan or need to manage a league, this app has got you covered!

## How Everything Talks to Each Other 🗣️

### The Big Picture
```
Frontend (React) ↔️ Backend (Node.js) ↔️ Database (MySQL)
```

### Frontend (React App)
- **Location**: `sports-league-system/frontend/`
- **What it does**: Pretty UI that users see and interact with
- **Tech**: React 18, React Router for navigation, Axios for API calls
- **Pages**: Home, Teams, Players, Matches, Admin, etc.
- **Runs on**: `http://localhost:3001`

### Backend (Node.js API)
- **Location**: `sports-league-system/backend/`
- **What it does**: Handles all the business logic and talks to the database
- **Tech**: Express.js server with MySQL2 for database connections
- **API Routes**: 
  - `/api/teams` - Get/Post team data
  - `/api/players` - Player info and CRUD operations
  - `/api/matches` - Match data and results
  - `/api/venues`, `/api/sponsors`, `/api/tickets`, etc.
- **Runs on**: `http://localhost:5000`

### Database (MySQL)
- **What**: `international_sports_league` database
- **Where**: Local XAMPP server
- **Tables**: Teams, Players, Matches, Venues, Sponsors, Contracts, etc.
- **Cool stuff**: Has stored procedures and triggers for fancy database operations

## How to Get This Running 🚀

### Prerequisites
- Node.js installed
- XAMPP running (for MySQL)
- Your favorite code editor

### Step 1: Database Setup
1. Start XAMPP and make sure MySQL is running
2. Import the `international_sports_league.sql` file into your MySQL
3. Database should be ready with sample data!

### Step 2: Backend Setup
```bash
cd sports-league-system/backend
npm install
npm start
```
Backend should be running on `http://localhost:5000` 🎉

### Step 3: Frontend Setup
```bash
cd sports-league-system/frontend  
npm install
npm start
```
Frontend should be running on `http://localhost:3001` 🎉

## The Flow of Data 📊

1. **User clicks something** on the React frontend
2. **Frontend makes API call** using Axios to the Express backend
3. **Backend processes the request** and queries the MySQL database
4. **Database returns data** to the backend
5. **Backend sends JSON response** back to frontend
6. **Frontend updates the UI** with the new data

Example: User clicks "View Teams" → Frontend calls `/api/teams` → Backend queries `teams` table → Returns team data → Frontend displays team cards

## Cool Features We Built 🔥

- **Full CRUD Operations**: Add/Edit/Delete teams, players, matches through the admin panel
- **Real-time Data**: Everything pulls from the actual database
- **Responsive Design**: Looks good on desktop and mobile
- **Animated Background**: Those floating colored circles (because why not?)
- **Clean UI**: Custom color palette and smooth animations
- **Admin Authentication**: Login system for admin functions

## File Structure 📁

```
sports-league-system/
├── backend/
│   ├── routes/          # API route handlers
│   ├── server.js        # Main server file
│   ├── package.json     # Backend dependencies
│   └── .env             # Database config
├── frontend/
│   ├── src/
│   │   ├── pages/       # React page components
│   │   ├── components/  # Reusable components
│   │   ├── services/    # API service functions
│   │   └── App.js       # Main React app
│   └── package.json     # Frontend dependencies
└── international_sports_league.sql  # Database schema
```

## Database Entities (The Important Tables) 📋
1. **Team** - All the football teams from different countries
2. **Player** - Individual players with their info
3. **Contract** - Player contracts (salaries, bonuses, etc.)
4. **Venue** - Stadiums where matches are played
5. **League_Match** - The actual matches/games
6. **Referee** - Match referees
7. **Statistics** - Player stats (goals, assists, fouls)
8. **Fan** - Registered fans
9. **Ticket** - Match tickets
10. **Sponsor** - Team and match sponsors
11. **Broadcasts** - Broadcasting info
12. **Broadcaster** - TV/streaming companies

## Database Magic ✨
Our database has some cool automated stuff:
- **Triggers**: Prevent double-booking venues, auto-update team goals
- **Stored Procedures**: Get player stats, match details with one call
- **Relationships**: Everything is properly connected with foreign keys

## ER Diagram & Resources 📊
[Check out our database design and demo videos](https://drive.google.com/drive/folders/1IvZvCWx8wwMnLVyj8HidKkg9kWjV80C-?usp=sharing)

## Troubleshooting 🔧

**Backend won't start?**
- Check if XAMPP MySQL is running
- Make sure the database exists and is imported
- Check the `.env` file for correct database credentials

**Frontend can't connect to backend?**
- Make sure backend is running on port 5000
- Check for CORS issues (we've got that covered though)
- Try refreshing the browser

**Database errors?**
- Make sure the `international_sports_league.sql` file is imported correctly
- Check if all tables exist in your MySQL database
- Verify XAMPP is running properly

**Can't login to admin?**
- Default admin credentials should be in the code
- Check the console for any authentication errors

## What's Next? 🚀

Feel free to:
- Add more features (maybe user registration?)
- Improve the UI (always room for improvement!)
- Add more data validation
- Implement real-time updates with WebSockets
- Deploy this thing to the cloud!

## Need Help? 🤝

Hit me up if you run into any issues or want to add new features. This system is pretty modular, so adding new stuff should be straightforward!

The database has some cool automated features like triggers and stored procedures that handle a lot of the complex logic automatically.

## Demo Videos & Resources 📹
[Check out our demo videos and database design](https://drive.google.com/drive/folders/1IvZvCWx8wwMnLVyj8HidKkg9kWjV80C-?usp=sharing)


## The Dream Team 👥
- **Angie van Rooyen** - Frontend wizard and UI/UX mastermind
- **Onthatile Lesufi** - Backend genius and database architect

## Tech Stack Summary 💻
- **Frontend**: React 18, React Router, Axios, Custom CSS with animations
- **Backend**: Node.js, Express.js, MySQL2, CORS
- **Database**: MySQL with triggers, stored procedures, and complex relationships
- **Development**: XAMPP for local MySQL, VS Code for coding

Happy coding! 💻✨

---

*P.S. If the animated balls in the background get annoying, you can always tone them down in the CSS... but why would you? They're pretty cool! 🏀*
