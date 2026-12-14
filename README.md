# Start It Up

Start It Up is a web platform for Tunisian startups and people looking to join their ecosystem. It brings job opportunities, professional events, and career guidance together in one place.

The project includes a React frontend and a Node.js REST API. The API stores user accounts, job listings, and events in MongoDB.

## Who is it for?

- **Candidates and engineers** looking for career opportunities at startups.
- **Startups and recruiters** who want to share job openings and events.
- **Ecosystem members** seeking career advice and information about technology and innovation.

## Features

### Accounts and member access

- Sign-up form with name, email address, password, and optional biography.
- Login with password verification and JWT generation.
- Password hashing with `bcrypt`.
- Member navigation displayed after login.

### Job opportunities

- Browse job listings stored in MongoDB.
- View job details and load additional listings.
- Create a job listing with a title and description.
- Start an application from a job listing, with a contact form and CV file selection.

### Events

- Browse events sorted by date, with a title, date, location, description, and image.
- View a few events initially, with an option to show more.
- Create an event through a form.
- Register for an event through an interface form.

### Explore and learn

- Home page introducing opportunities in the Tunisian startup ecosystem.
- About page describing the platform's mission and areas such as web development, data analytics, UI/UX design, and software testing.
- Career guidance covering resumes, networking, interviews, job-search organization, and continued learning.
- Navigation between the home, careers, events, career advice, and about pages.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, React Router, Axios, React Icons, CSS |
| API | Node.js, Express |
| Database | MongoDB, Mongoose |
| Accounts and password security | JSON Web Token, bcrypt |

## Run locally

### Prerequisites

- Node.js and npm
- A local MongoDB instance or an accessible MongoDB URI

### 1. Configure and start the API

```bash
cd backend/BackendStartItUp
npm install
```

Copy the configuration template to `.env` and update the values:

```bash
cp .env.example .env
```

In PowerShell, use `Copy-Item .env.example .env` instead.

```env
MONGO_URI=mongodb://127.0.0.1:27017/startup
JWT_SECRET=replace-with-a-long-random-secret
PORT=5000
```

Start the API in development mode:

```bash
npm run dev
```

The API listens on `http://localhost:5000` by default. Use `npm start` for a regular start.

### 2. Start the React frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`. The frontend currently sends API requests to `http://localhost:5000`.

## API routes

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/register` | Register a user |
| `POST` | `/api/login` | Verify credentials and return a JWT |
| `GET` | `/api/posts` | Retrieve job listings |
| `POST` | `/api/posts` | Create a job listing |
| `POST` | `/api/posts/apply` | Add an application to a job listing |
| `GET` | `/api/events` | Retrieve events |
| `POST` | `/api/events` | Create an event |

## Project structure

```text
.
├── backend/BackendStartItUp/
│   ├── controllers/         # API request handlers
│   ├── models/              # MongoDB schemas for users, jobs, and events
│   ├── routes/              # REST API routes
│   ├── app.js               # Server configuration and startup
│   └── .env.example         # Local configuration template
└── frontend/
    ├── public/              # HTML page and public assets
    └── src/
        ├── pages/           # App pages and views
        ├── styles/          # CSS styles
        └── assets/          # Images and fonts
```

## Current status

User accounts, job listings, and events are connected to the API and MongoDB. Some interactions are still frontend prototypes: event registrations are not sent to the server, and the job application form does not upload or store the selected CV. Job creation currently uses a creator ID defined in the frontend. The API allows requests from all origins by default.

Before a public deployment, connect these forms to the API, protect job creation and application routes with authentication, restrict allowed CORS origins, and set production secrets.

## License

No license has been defined for this project yet.
