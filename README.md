# AnnapurnaAI – Ancient Indian Food Recommender

AnnapurnaAI pairs Ayurvedic wisdom with modern wellness tracking. It delivers personalized food and ritual guidance through a React + Tailwind web client, an Express API, and MongoDB persistence (with an in-memory fallback for local development).

## ✨ Features

- JWT-based authentication with profile enrichment flow (height, weight, activity, conditions).
- Ayurvedic-inspired home experience with featured foods, remedy of the day, and educational content.
- Dashboard with hydration, calorie, sleep insights, and interactive Recharts visualizations.
- Disease-aware food recommendations and a guided chatbot for holistic questions.
- Mobile-first UI with earthy Ayurveda palette, custom components, and Tailwind theming.

## 🧭 Project Layout

```
.
├── client/                  # React + Vite frontend (Tailwind, Recharts)
│   ├── src/
│   │   ├── api/             # Axios wrappers for backend endpoints
│   │   ├── components/      # Reusable UI components (Navbar, charts, forms, etc.)
│   │   ├── context/         # Auth provider + hooks
│   │   ├── data/            # Static enums (diseases, activity levels)
│   │   ├── pages/           # Route-level screens
│   │   └── config/          # Environment constants
│   └── .env.example         # Frontend environment template
├── server/                  # Express API + Mongo models
│   ├── src/
│   │   ├── config/          # Env + database bootstrap (Atlas or in-memory)
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Auth guards
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routing modules
│   │   ├── seed/            # Ayurvedic food seed data
│   │   └── utils/           # Helpers (JWT, remedies)
│   └── .env.example         # Backend environment template
├── package.json             # Root scripts (dev, build, start)
└── README.md                # Project documentation
```

## ⚙️ Prerequisites

- Node.js 18+
- npm 9+
- MongoDB Atlas URI (or rely on the bundled in-memory fallback for local testing)

## 🚀 Quick Start

```bash
# Install all dependencies
npm run install:all

# Start both API (port 5000) and client (port 5173) with hot reload
npm run dev
```

The API automatically seeds Ayurvedic food data and falls back to an in-memory MongoDB instance when a real URI is unavailable (non-production only).

## 🧪 Production Build & Preview

```bash
# Build the React client
npm run build

# Start the API (ensure env vars are set first)
npm start
```

Ensure the following environment variables are configured (examples in the `.env.example` files):

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster/annapurnaai` |
| `JWT_SECRET` | Secret for signing JWTs | `change-me` |
| `CLIENT_URL` | Comma-separated list of allowed origins | `http://localhost:5173` |
| `VITE_API_BASE_URL` | Frontend API base URL | `http://localhost:5000/api` |

## 📡 API Endpoints

- `POST /api/auth/signup` – register & receive JWT
- `POST /api/auth/login` – authenticate user
- `GET /api/auth/profile` – fetch profile (requires auth)
- `PUT /api/auth/profile` – update profile (requires auth)
- `GET /api/foods/featured` – curated food list
- `GET /api/foods/remedy-of-the-day` – spotlight remedy
- `GET /api/foods/recommendations?disease=...` – condition-based suggestions
- `GET /api/health/metrics` – dashboard data (requires auth)
- `POST /api/health/logs` – log daily stats (requires auth)
- `POST /api/chatbot/ask` – Ayurvedic chatbot (token optional)

## 🛡️ Authentication

- JWT stored client-side and attached via `Authorization: Bearer <token>`
- Profile setup required after signup before accessing the dashboard
- Logout clears token and cached profile

## 🧘 Design System

- Tailwind CSS with custom palette (`sand`, `forest`, `earth`, `moss`, `clay`)
- Playfair Display for headings, Inter for body
- Card-based layouts with soft shadows and grain textures
- Fully responsive across breakpoints

## 📦 Deployment Notes

- Build the client (`npm run build`) and deploy `client/dist` to Vercel.
- Deploy the Express API separately (Supabase, Render, Railway, etc.) or use Vercel Serverless functions with appropriate adapters.
- Set `VITE_API_BASE_URL` to the deployed API URL before building for production.

---

Feel free to extend AnnapurnaAI with dosha assessment quizzes, push notifications, or integrations with wearable devices for richer wellness insights. Pranam! 🙏🏼
