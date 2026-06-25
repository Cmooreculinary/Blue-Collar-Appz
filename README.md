# Blue Collar Apps Co. — Showcase App

> "There has to be a better way." — Operator-built hospitality software, from the trench.

Full-stack company showcase: React/TypeScript/Vite frontend + FastAPI/MongoDB backend.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS 3, React Router 6 |
| Backend | FastAPI, Python 3.11+, pymongo, slowapi |
| Database | MongoDB (Atlas) |
| Deploy | Vercel (frontend) · Render (backend) |

## Local Development

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev          # http://localhost:5173
```

### Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # fill in MONGO_URI
python main.py         # http://localhost:8000
```

## Environment Variables

**Frontend** (`frontend/.env`):
- `VITE_API_URL` — backend URL (default: `http://localhost:8000`)
- `VITE_ENABLE_VALUES_FAITH` — `true` to show faith/values section (default: `false`)

**Backend** (`.env`):
- `MONGO_URI` — MongoDB Atlas connection string
- `CORS_ORIGINS` — comma-separated allowed origins
- `SENDGRID_API_KEY` — for lead notification emails
- `NOTIFICATION_EMAIL` — email to receive lead notifications
- `STRIPE_SECRET_KEY` + `ENABLE_STRIPE=true` — optional All-Access Pass deposits

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Service health check |
| GET | `/products` | Full product catalog JSON |
| POST | `/lead` | Submit a lead (rate-limited: 10/min) |
| POST | `/waitlist` | Join a product waitlist (rate-limited: 20/min) |

## Deploy

- **Frontend → Vercel**: set `VITE_API_URL` to your Render backend URL; `vercel.json` handles SPA routing.
- **Backend → Render**: set `MONGO_URI`, `CORS_ORIGINS` (Vercel domain + localhost), and optional notification vars.
