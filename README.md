# GitHub Connector

A Node.js / Express backend that authenticates with GitHub via **OAuth 2.0** and exposes REST endpoints to fetch repositories.

---

## Tech Stack

| Package            | Purpose                          |
|--------------------|----------------------------------|
| express            | HTTP server                      |
| passport           | Authentication middleware        |
| passport-github2   | GitHub OAuth 2.0 strategy        |
| dotenv             | Environment variable management  |
| express-session    | Session management               |
| axios              | HTTP client for GitHub API       |

---

## Folder Structure

```
src/
├── app.js                        # Express app setup
├── server.js                     # HTTP server entry point
├── config/
│   └── config.js                 # Environment config
├── routes/
│   └── github.routes.js          # Auth & repo routes
├── controllers/
│   └── github.controller.js      # Request handlers
├── services/
│   └── github.service.js         # Business logic
├── integrations/
│   └── github.client.js          # Axios GitHub client
├── middlewares/
│   └── auth.middleware.js        # Passport strategy & guards
├── utils/
│   └── errorHandler.js           # Error classes & middleware
└── constants/
    └── apiEndpoints.js           # GitHub API URL constants
```

---

## Setup Instructions

### 1. Prerequisites

- **Node.js** ≥ 18
- A **GitHub OAuth App** — create one at <https://github.com/settings/developers>
  - Set **Homepage URL** to `http://localhost:3000`
  - Set **Authorization callback URL** to `http://localhost:3000/auth/github/callback`

### 2. Clone & Install

```bash
git clone <repository-url>
cd Backend_Assign
npm install
```

### 3. Configure Environment Variables

Copy the `.env` file and fill in your credentials:

```env
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/auth/github/callback
SESSION_SECRET=any_random_secret_string
PORT=3000
NODE_ENV=development
```

### 4. Run the Project

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

The server will start at **http://localhost:3000**.

---

## API Endpoints

### Authentication

| Method | Endpoint                  | Description                          |
|--------|---------------------------|--------------------------------------|
| GET    | `/auth/github`            | Initiate GitHub OAuth login          |
| GET    | `/auth/github/callback`   | OAuth callback (handled internally)  |
| GET    | `/auth/success`           | Returns authenticated user profile   |
| GET    | `/auth/failure`           | Returns auth failure message         |
| GET    | `/auth/logout`            | Logs out and destroys session        |

### Repositories (🔒 Requires Authentication)

| Method | Endpoint              | Description                                  |
|--------|-----------------------|----------------------------------------------|
| GET    | `/repos`              | Fetch authenticated user's repositories      |
| GET    | `/repos/:username`    | Fetch repositories for a specific user       |
| GET    | `/repos/org/:orgName` | Fetch repositories for an organization       |

#### Query Parameters (all repo endpoints)

| Parameter   | Default   | Description                    |
|-------------|-----------|--------------------------------|
| `per_page`  | `30`      | Number of repos per page       |
| `sort`      | `updated` | Sort by: created, updated, pushed, full_name |
| `direction` | `desc`    | Sort direction: asc, desc      |
| `page`      | `1`       | Page number for pagination     |

### Example Usage

```bash
# 1. Open in browser to authenticate:
http://localhost:3000/auth/github

# 2. After authentication, fetch your repos:
http://localhost:3000/repos

# 3. Fetch repos for a specific user:
http://localhost:3000/repos/octocat

# 4. Fetch repos for an organization:
http://localhost:3000/repos/org/google

# 5. With query parameters:
http://localhost:3000/repos?per_page=10&sort=created&direction=asc

# 6. Logout:
http://localhost:3000/auth/logout
```

---

## Error Handling

All errors follow a consistent JSON format:

```json
{
  "success": false,
  "error": {
    "message": "Human-readable error description"
  }
}
```

| Status Code | Meaning                           |
|-------------|-----------------------------------|
| 401         | Not authenticated / token expired |
| 403         | Forbidden / rate-limited          |
| 404         | Resource not found                |
| 504         | GitHub API timeout                |
| 500         | Internal server error             |

---

## License

ISC
