# Undoom 🚀

**Break the procrastination-guilt loop. Build momentum. Take control of your life.**

Undoom is an anti-procrastination and life momentum platform that helps you break free from the guilt-avoidance cycle. Built with the MERN stack and powered by AI, Undoom makes it easier to start, build momentum, and sustain progress on what matters most.

---

## 🎯 Vision

Procrastination isn't just about laziness — it's a vicious cycle of guilt and avoidance. Undoom helps you:
- **Break the loop**: Acknowledge tasks without judgment
- **Build momentum**: Start small, celebrate progress
- **Stay accountable**: AI-powered nudges and insights

---

## 🛠️ Tech Stack

### Frontend
- **React** — Modern UI library
- **Vite** — Lightning-fast build tool
- **Tailwind CSS** — Utility-first styling
- **React Router** — Client-side routing
- **Axios** — HTTP client for API calls

### Backend
- **Node.js** — JavaScript runtime
- **Express** — Web framework
- **MongoDB** — NoSQL database
- **Mongoose** — ODM for MongoDB
- **JWT** — Authentication
- **OpenAI API** — AI-powered features (coming soon)

---

## 📁 Project Structure

```
undoom/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── hooks/          # Custom React hooks
│   │   ├── context/        # Auth & app state context
│   │   ├── services/       # API call helpers
│   │   └── utils/          # Helper utilities
│   └── package.json
│
├── server/                 # Express backend
│   ├── routes/             # API routes
│   ├── controllers/        # Business logic
│   ├── models/             # Mongoose schemas
│   ├── middleware/         # Auth & error handling
│   ├── services/           # AI, notifications, etc.
│   ├── config/             # DB and env config
│   └── package.json
│
├── .env.example            # Environment variables template
├── .gitignore
├── package.json            # Root scripts for concurrent dev
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (local or cloud instance)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shaantshor/undoom.git
   cd undoom
   ```

2. **Install dependencies for all packages**
   ```bash
   npm run install:all
   ```
   Or manually:
   ```bash
   npm install              # Root dependencies
   cd client && npm install # Frontend dependencies
   cd ../server && npm install # Backend dependencies
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your configuration:
   - `MONGODB_URI`: Your MongoDB connection string
   - `PORT`: Server port (default: 5000)
   - `JWT_SECRET`: Secret for JWT token generation
   - `OPENAI_API_KEY`: OpenAI API key (for future AI features)

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

### Running the Application

#### Development Mode (Recommended)
Run both client and server concurrently:
```bash
npm run dev
```

#### Run Separately
```bash
# Terminal 1 - Run server
npm run server

# Terminal 2 - Run client
npm run client
```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/ping

---

## 📡 API Endpoints

### Health Check
```http
GET /api/ping
Response: { "message": "pong" }
```

More endpoints will be added as features are developed.

---

## 🗺️ Development Roadmap

### Phase 1: Foundation (Current)
- [x] MERN boilerplate setup
- [x] Project structure
- [x] Basic routing
- [ ] Authentication system
- [ ] User profiles

### Phase 2: Core Features
- [ ] Task management
- [ ] Progress tracking
- [ ] Momentum scoring system
- [ ] Daily check-ins

### Phase 3: AI Integration
- [ ] AI-powered task breakdown
- [ ] Intelligent nudges
- [ ] Progress insights
- [ ] Personalized recommendations

### Phase 4: Social & Gamification
- [ ] Accountability partners
- [ ] Streaks & achievements
- [ ] Community features
- [ ] Leaderboards

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the ISC License.

---

## 💬 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ to help you overcome procrastination and build life momentum.**

