# Rahul Suthar | Developer Portfolio

Personal portfolio for Rahul Suthar. The repository keeps the Vite frontend and Express API as separate deployable applications.

## Repository structure

```text
.
├── frontend/                  # React + Vite application (Vercel root)
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── config/api.js      # Central API endpoint configuration
│   │   └── section/
│   ├── .env.example           # Public frontend configuration template
│   ├── package.json
│   └── vite.config.js
├── backend/                   # Express API (Render root)
│   ├── api/                   # Optional Vercel serverless entry point
│   ├── src/
│   │   ├── controllers/
│   │   ├── DB/
│   │   ├── models/
│   │   ├── routers/
│   │   └── server.js
│   ├── .env.example           # Server-only environment template
│   └── package.json
├── .gitignore
└── package.json               # Workspace command shortcuts
```

## Environment setup

Create `frontend/.env` from `frontend/.env.example` and set the API origin and public profile values as needed. For local development, leave `VITE_API_BASE_URL` empty so Vite proxies `/api` to `http://localhost:4000`. For deployment, set `VITE_API_BASE_URL` to the backend origin, such as the Render service URL, in the Vercel project's Environment Variables.

Create `backend/.env` from `backend/.env.example`. Keep the GitHub token, MongoDB credentials, and all other private values here locally and in the backend host's environment settings. Set `FRONTEND_URL` to the frontend origin allowed to call the API; multiple origins can be comma-separated.

Vite embeds every `VITE_*` variable into browser code. These variables are public configuration only. Never put tokens, passwords, or other secrets in `frontend/.env` or Vercel frontend variables.

## Local development

Install dependencies separately:

```bash
npm --prefix frontend install
npm --prefix backend install
```

Run the backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev
```

The frontend opens at the URL printed by Vite, usually `http://localhost:5173`. Root scripts are shortcuts for the frontend and backend package scripts.

## API endpoints

Endpoint URLs are centralized in `frontend/src/config/api.js` and can be overridden with the frontend environment variables below:

| Variable | Default path | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | empty locally | Backend origin; set to the deployed API origin for production |
| `VITE_GITHUB_ENDPOINT` | `/api/github` | GitHub statistics |
| `VITE_LEETCODE_ENDPOINT` | `/api/leetcode` | LeetCode statistics |
| `VITE_CONTACT_ENDPOINT` | `/api/contact` | Contact form submissions |
| `VITE_CHAT_ENDPOINT` | `/api/chat` | Portfolio assistant questions |
| `VITE_GITHUB_USERNAME` | `rahulsuthar90243-stack` | GitHub profile shown in the portfolio |
| `VITE_LEETCODE_USERNAME` | `Rahul901` | LeetCode profile shown in the portfolio |

The backend exposes `/api/contact` for form submissions and `/api/chat` for Kiyut AI. The chat endpoint uses the profile context in `backend/src/chatBotServer/aboutRAG.ts` and requires `GOOGLE_API_KEY` in the backend environment. GitHub and LeetCode requests are made by the backend so their credentials stay server-side.

## Deployment

- **Vercel frontend:** set the project Root Directory to `frontend`. Set `VITE_API_BASE_URL` to the Render backend URL and configure the public profile variables in Vercel Environment Variables, then deploy.
- **Render backend:** set the service Root Directory to `backend`, use `npm install` to install and `npm start` to run, and configure the values from `backend/.env.example` in Render Environment Variables. Set `FRONTEND_URL` to the deployed Vercel origin.

## Troubleshooting

- Check `http://localhost:4000/` to confirm that the local backend is running.
- If API requests fail locally, start both applications and confirm the Vite proxy target matches the backend port.
- For a deployed CORS error, verify that Render's `FRONTEND_URL` exactly matches the frontend origin, including `https://` and any preview domain you intend to allow.
- Restart or redeploy the backend after changing backend environment variables. Rebuild/redeploy the frontend after changing Vite environment variables.
