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
<img width="1837" height="883" alt="Screenshot 2027-01-01 125104" src="https://github.com/user-attachments/assets/e112f218-4fb0-4180-a588-083f1e2ef90a" />


## AI development experience
The starting code and setup guidance came from Claude (an AI assistant). I ran the app locally and used Code0 (CodeZero) to understand it.

### Code0 task 1: Understanding the API
I asked Code0 to explain routes.js. It could not find the file, so I pasted the code. It explained the four APIs. I checked Job.js and found that its example status "open" is invalid. Allowed values are Applied, Interview, Offer and Rejected.
### Code0 task 2: Delete confirmation
I asked Code0 to ask for confirmation before deleting a job. It added window.confirm in App.jsx. I checked the change in the code and tested it in the app: Cancel kept the job and OK deleted it.

### Code0 task 3: Testing empty input
I asked Code0 what happens if the company is only spaces. It explained that Mongoose trims the value and rejects it. I tested this in the app: the error "Company is required" appeared and no job was added.
