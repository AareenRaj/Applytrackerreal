# ApplyPilot

A job application tracker. Job seekers often lose track of where they applied and what stage each application is at; ApplyPilot keeps that in one list.

## User workflows
1. Add a job after applying for it; the status starts as Applied.
2. Change the status when the company replies.
3. Filter by status to see what needs attention.
4. Delete an entry you no longer need.

## Features
- Add an application (company, role, date, notes)
- Move it between Applied, Interview, Offer and Rejected
- Filter by status, with counts
- Delete with confirmation
- Validation in the form and on the server, with readable error messages

## Technologies
MongoDB, Mongoose, Express 5, Node.js, React 18, Vite. Tests use `node:test` and Supertest.

## Architecture
React (client) → `/api` (Vite proxy) → Express routes → controllers → Mongoose model → MongoDB

    server/src/   config, constants, models, routes, controllers, middleware, app.js, server.js
    server/tests/ API tests
    client/src/   App.jsx, api.js, constants.js, hooks/, components/

| Method | Route | Purpose |
|---|---|---|
| GET | /api/applications?status= | List |
| POST | /api/applications | Create |
| PATCH | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and run
You need Node.js 20+ and MongoDB (a local install, or a MongoDB Atlas connection string).

## Running the application

Terminal 1:

    cd server
    npm install
    cp .env.example .env    # edit MONGODB_URI if using Atlas
    npm run dev

Terminal 2:

    cd client
    npm install
    npm run dev

Open http://localhost:5173.

## Testing
With MongoDB running: `cd server && npm test`. It uses the `applypilot_test` database and drops it afterwards. Set `TEST_MONGODB_URI` to use another one, never your real data.

The tests cover create, filter, status change, delete, missing records and invalid input. A browser run also checked adding, status change, deleting and reloading.

### Bug found and fixed
Sending `"appliedOn": null` saved an application without a date. A test reproduced it; making the field required in the schema fixed it.

## Screenshot
![ApplyPilot](docs/screenshot.png)

## Known limitations
- No login: everyone using the server shares one list
- Company, role and notes cannot be edited in the UI (the API supports it)
- No pagination or text search
- The setup above is for development; production hosting is not configured

## AI development experience
The initial code, tests and this README draft were generated with Claude (Anthropic).

### Tasks with Code0
_To be completed after each task is actually done._

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| Understand the data flow from form to MongoDB | Code0 (Codex provider) read the files and explained each step from the React form to the database | I opened the form, hook, API helper and controller, and confirmed a new entry appeared in Atlas | I can follow how an application is saved |
| Add editing of company, role and notes | | | |
| Add search by company or role | | | |
| Add a test for over-long company names | | | |

