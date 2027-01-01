# Job Application Tracker
Track job applications and their status in one place.

## Features
Add, edit, delete, search and filter applications; status counts; validation and error messages.

## Tech and architecture
React (Vite) -> Express REST API -> Mongoose -> MongoDB

| Method | Route | Action |
|---|---|---|
| GET / POST | /api/jobs | List / create |
| PUT / DELETE | /api/jobs/:id | Update / delete |

## Setup
Needs Node.js 20.6+ and MongoDB (local or Atlas).

    cd server && npm install     # copy .env.example to .env, set MONGO_URI
    npm start
    cd ../client && npm install  # in a second terminal
    npm run dev                  # open http://localhost:5173

## Known limitations
No login (everyone sees the same data), no pagination, no automated tests.

## Screenshots
(add here)

## AI development experience
(add the AI tools actually used, and 3-5 real Code0 tasks: what was asked, what I verified, outcome)
