# Puzzle Hub — Backend API

## Stack
- **Node.js + Express** — REST API server
- **MongoDB + Mongoose** — database & ODM
- **JWT** — authentication
- **bcryptjs** — password hashing
- **WebSockets (ws)** — real-time leaderboard updates

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Start MongoDB
Make sure MongoDB is running locally, or use MongoDB Atlas and set MONGODB_URI.

### 4. Run the server
```bash
npm run dev    # development (nodemon)
npm start      # production
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | — | Register user |
| POST | /api/auth/login | — | Login, get JWT |
| GET | /api/auth/me | ✓ | Get current user |
| POST | /api/scores | ✓ | Submit a game score |
| GET | /api/scores/leaderboard | — | Global leaderboard |
| GET | /api/scores/my | ✓ | My score history |
| GET | /api/scores/stats | ✓ | My dashboard stats |
| GET | /api/games | — | List all games |
| GET | /api/games/daily | — | Today's daily challenge |
| POST | /api/games | Admin | Add a game |
| PUT | /api/games/:id | Admin | Edit a game |
| DELETE | /api/games/:id | Admin | Remove a game |
| GET | /api/users/profile | ✓ | My profile + stats |
| PUT | /api/users/profile | ✓ | Update profile |
| GET | /api/users | Admin | List all users |

## WebSocket Events
Connect to `ws://localhost:5000` after the server starts.

```js
const ws = new WebSocket('ws://localhost:5000');
ws.onmessage = (e) => {
  const { type, data } = JSON.parse(e.data);
  if (type === 'NEW_SCORE') {
    // Update leaderboard UI in real time
  }
};
```

## Folder Structure
```
puzzle-hub-backend/
├── server.js          # Entry point + WebSocket setup
├── config/
│   └── db.js          # MongoDB connection
├── models/
│   ├── User.js        # User schema + password hashing
│   ├── Score.js       # Score schema + indexes
│   └── Game.js        # Game catalog schema
├── middleware/
│   └── auth.js        # JWT protect + adminOnly
├── routes/
│   ├── auth.js        # Register/login
│   ├── scores.js      # Score submit + leaderboard
│   ├── games.js       # Game CRUD (admin)
│   └── users.js       # Profile management
└── .env.example       # Environment variable template
```
