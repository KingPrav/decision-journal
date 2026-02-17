# Decision Journal – Prediction Calibration Platform

A web-based system that helps individuals improve decision-making by tracking predictions, measuring accuracy, and identifying cognitive biases (overconfidence/underconfidence).

## Features

- **User Authentication** – Register, login with JWT
- **Decision Tracking** – Create, edit, delete decisions with:
  - Title, description, reasoning
  - Category (career, finance, personal, health, relationships, other)
  - Expected outcome & confidence (0–100%)
  - Review date
- **Outcome Review** – Record actual outcome, mark as correct/incorrect/partial, add reflection
- **Analytics Dashboard** – Accuracy rate, average confidence, calibration score, monthly trends, category breakdown

## Tech Stack

- **Frontend:** React, Vite, Recharts
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Auth:** JWT, bcrypt

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Backend

```bash
cd backend
npm install
# Create .env with MONGODB_URI and JWT_SECRET (see .env.example)
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at http://localhost:3000 and proxies API requests to the backend at http://localhost:5000.

### Environment Variables (backend/.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/decision-journal
JWT_SECRET=your-secret-key
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get profile (auth required) |
| GET | /api/decisions | List decisions |
| POST | /api/decisions | Create decision |
| GET | /api/decisions/:id | Get decision |
| PUT | /api/decisions/:id | Update decision |
| DELETE | /api/decisions/:id | Delete decision |
| PUT | /api/decisions/:id/review | Record outcome |
| GET | /api/analytics/summary | Summary stats |
| GET | /api/analytics/trends | Monthly trends |
| GET | /api/analytics/categories | Category accuracy |
