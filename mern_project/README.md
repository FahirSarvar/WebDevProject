# WebStars – Task Management System (COMP229 Project Part 2)

A MERN app (MongoDB, Express, React, Node) where users sign up, sign in and manage their own tasks
(title, description, due date, priority and pending/completed status).

**Team WebStars:** Armand Lagman, Haider Rahi, Fahir Sarvar, Jason Mariano, Ethan Meachem

## Features
- Home / landing page with the site name and team logo (shows upcoming tasks when signed in)
- Sign up, Sign in, Sign out (JWT authentication)
- Navigation bar that highlights the current page and shows **My Tasks / My Profile / Sign out** when signed in
- Full CRUD on **tasks** (create, view, edit, delete, mark completed)
- Full CRUD on the **user** (sign up = create, My Profile = view / edit / delete account)

## Run locally

1. Backend (from this folder):
   ```bash
   npm install
   cp .env.example .env     # then put your MongoDB Atlas URI and a JWT secret in .env
   npm run dev              # Server started on port 3000 + Connected to the database!
   ```
2. Frontend (second terminal):
   ```bash
   cd client
   npm install
   npm run dev              # open http://localhost:5173
   ```
   Vite forwards `/api` and `/auth` calls to the backend on port 3000.

## Testing

**Unit tests (Vitest + React Testing Library)**
```bash
cd client
npm test
```
Take a screenshot of the result for the submission.

**E2E tests (Cypress)** – start the backend and the frontend first, then:
```bash
cd client
npx cypress install      # first time only, downloads Cypress
npm run cy:open          # opens Cypress, pick E2E > tasks.cy.js
# or: npm run cy:run     # runs headless and saves a video in cypress/videos
```

## Deploy (Render + MongoDB Atlas)

Express serves the built React app, so there is only **one** service to deploy.

1. In MongoDB Atlas → Network Access, allow `0.0.0.0/0` so Render can connect.
2. Push the project to GitHub.
3. On https://render.com → **New → Web Service** → connect the GitHub repo.
   - Root Directory: the folder that contains this README (e.g. `mern_project`)
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment variables: `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `CYPRESS_INSTALL_BINARY=0` (skips downloading Cypress on Render so builds stay fast)
4. Open the `https://<your-app>.onrender.com` link.

**CI/CD demo:** Render redeploys automatically on every push to `main`.
Create a branch (`git checkout -b update-home`), change some text on the Home page,
push, merge the pull request into `main`, wait for Render to redeploy, refresh the site
and take before/after screenshots.

## Folder structure

```
config/config.js            configuration variables
server.js                   starts the server + connects to MongoDB
server/express.js           Express app, middleware, routes, serves client/dist
server/models/              user.model.js, task.model.js
server/controllers/         user, auth, task controllers
server/routes/              user, auth, task routes
server/helpers/             dbErrorHandler.js
client/src/                 React app (home, tasks, signin, signup, profile, navbar)
client/src/tests/           unit tests
client/cypress/e2e/         Cypress E2E test
```

## API endpoints

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | /api/users | no | create user (sign up) |
| GET | /api/users | no | list users |
| GET | /api/users/:userId | signed in | read one user |
| PUT | /api/users/:userId | signed in + same user | update user |
| DELETE | /api/users/:userId | signed in + same user | delete user (and their tasks) |
| POST | /auth/signin | no | sign in, returns JWT |
| GET | /auth/signout | no | sign out |
| POST | /api/tasks | signed in | create task (owner = signed-in user) |
| GET | /api/tasks | signed in | list my tasks (sorted by due date) |
| GET | /api/tasks/:taskId | signed in + owner | read one task |
| PUT | /api/tasks/:taskId | signed in + owner | update task |
| DELETE | /api/tasks/:taskId | signed in + owner | delete task |

Protected routes need the header: `Authorization: Bearer <token>`
