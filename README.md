# UniSync — MERN Campus App

## Project Structure

```
UniSync/
├── client/          # React + Vite + Tailwind frontend
└── server/          # Node.js + Express + MongoDB backend
```

## Setup

### Backend

```bash
cd server
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm install
npm run seed           # seed sample events & clubs
npm run dev            # starts on port 5000
```

### Frontend

```bash
cd client
cp .env.example .env   # set VITE_API_URL=http://localhost:5000
npm install
npm run dev            # starts on port 5173
```

## Deployment

### Backend → Render
- Build command: `npm install`
- Start command: `node server.js`
- Add env vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`

### Frontend → Vercel
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Add env var: `VITE_API_URL=https://your-render-url.onrender.com`
