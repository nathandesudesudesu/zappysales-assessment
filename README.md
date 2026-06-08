# User & Address Admin

Admin web app to view users and manage their profile info and addresses.

- **Frontend:** React + TypeScript + Material UI → runs at `http://localhost:3000`
- **Backend:** Java + Spring Boot REST API → runs at `http://localhost:2026`

---

## Setup instructions

### What you need installed first

| Tool | Minimum version | Check if you have it |
|------|-----------------|----------------------|
| **Node.js** | 18+ | `node -v` |
| **Java (JDK)** | 17+ | `java -version` |

You do **not** need Maven installed globally. The backend includes a Maven Wrapper (`backend/mvnw.cmd` on Windows).

### Step 1 — Open the project folder in your terminal

All commands below work in **PowerShell**, **CMD**, and **bash** — same syntax for `npm`.

**Windows (PowerShell example):**
```powershell
cd C:\{folder_location}\zappysales-assessment
```

**Windows (CMD)** — same idea, use your path:
```cmd
cd C:\{folder_location}\zappysales-assessment
```

**macOS / Linux:**
```bash
cd path/to/zappysales-assessment
```

Use the folder that contains `package.json`, `frontend/`, and `backend/`.

### Step 2 — Install dependencies (one command)

From the **project root**, run:

```bash and powershell
npm run install:all
```

This installs:
- Root tooling (used to run both apps together)
- Frontend npm packages (`frontend/node_modules`)

The first backend run will auto-download Maven via the wrapper — no separate install step needed for the backend.

### Step 3 — Start frontend and backend (one command)

Still from the **project root**:

```bash and powershell
npm run dev
```

This starts **both** at the same time:
- **Frontend (fe):** `http://localhost:3000` — open this in your browser
- **Backend (be):** `http://localhost:2026/api` — the API the frontend calls

Leave this terminal running while you use the app. Press `Ctrl + C` to stop both.

> **First backend start may take 30–60 seconds** while Maven downloads dependencies. Wait until you see `Started UserAdminApplication` in the terminal.

### Step 4 — Use the app

1. Open **http://localhost:3000** in your browser
2. You should see the **Users** list (5 sample users)
3. Click a row to open that user's profile and addresses
4. Edit profile fields or add/edit/delete addresses — changes apply immediately (in-memory; resets when the backend restarts)

### What to explore (assessment walkthrough)

Once the app is running, here's a quick map of what was built and where to look — aligned with the assessment brief.

#### Frontend — pages & flows

| Page | URL | What to try |
|------|-----|-------------|
| **User list** | `/users` | Scan the table (name, email, address count). Click a row to drill in. Hit **Add user** to create a new account. |
| **User detail** | `/users/:id` | Edit profile (email, first/last name) and save. Add, edit, or delete addresses inline. Use **Back to users** or the breadcrumb to return. |

The core flow is **List → Detail → modify profile and/or addresses** — no modals hiding the 1-to-many relationship.

#### Backend — API & structure

- **In-memory store** — no database; data seeds on startup and persists until the backend restarts
- **Layered Spring Boot app** — `Controller` → `Service` → in-memory store, with DTOs defining the API contract
- **Two user response shapes** — summary for the list, full user + addresses for the detail page
- **Nested address routes** — `/users/{userId}/addresses/{addressId}` mirrors the parent-child model in the UI

Key files to skim: `UserController.java`, `UserService.java`, and the `dto/` folder.

#### How this maps to the brief

If it's helpful while reviewing, here are the areas from the assessment criteria and where they show up in this project:

| Focus area | Where it lives in this build |
|------------|------------------------------|
| **Cleanness & lightness** | UI on `/users` and `/users/:id` — panel layout, spacing, kept minimal. Code organized under `pages/`, `components/`, `api/`, `theme/`. |
| **Navigation** | List → detail via row click, with a back link and breadcrumb to return. Profile and addresses share one detail page rather than tabs or modals. |
| **Frontend proficiency** | MUI for tables, forms, dialogs, and snackbars. TanStack Query + React Hook Form for data and form state. Layout stacks on smaller widths. |
| **Pragmatism** | Separate list vs detail API shapes — summary with `addressCount` for the table, full `addresses[]` on the detail endpoint. |

#### A quick path if you're short on time

1. `/users` — seeded user list with name, email, and address counts
2. `/users/3` (Priya) — profile and multiple addresses on one page
3. Edit and save a profile field — snackbar feedback, change sticks on refresh
4. Add or remove an address — address count on the list updates when you navigate back
5. **Add user** — creates a new account and opens their detail page
6. *(Optional)* `GET http://localhost:2026/api/users` — summary API response in the browser

### Optional — run frontend or backend separately

```bash and powershell
npm run dev:fe
npm run dev:be
```

- `dev:fe` — frontend only (port 3000)
- `dev:be` — backend only (port 2026)

Use these if you only want to work on one side, or if you're debugging a single service.

### Troubleshooting

| Problem | Fix |
|---------|-----|
| `node` or `npm` not found | Install Node.js 18+ and reopen your terminal |
| `java` not found | Install JDK 17+ and reopen your terminal |
| Port 3000 or 2026 already in use | Stop the other process, or close any previous `npm run dev` session |
| Frontend loads but shows errors | Make sure the backend is running (`npm run dev:be` or full `npm run dev`) |

**Kill a stuck process on Windows (PowerShell)** — if a previous dev session didn't shut down cleanly:

```powershell
# Find what's using a port
netstat -ano | findstr :2026

# Stop it by PID (replace 12345 with the number from the last column)
Stop-Process -Id 12345 -Force
```

---

## Design choices — User → Address flow

### Navigation (how the UI is organized)

- **User list page** (`/users`) — shows name, email, and how many addresses each user has
- **User detail page** (`/users/:id`) — one page for profile edits **and** all addresses for that user
- Click a table row to go to detail; use **Back to users** or the breadcrumb to return

I kept it to two screens instead of modals or tabs so the flow stays obvious: pick a user → manage everything about them on one page.

### Why addresses live on the detail page, not the list

A user can have **many** addresses (1-to-many). The list page is for scanning users quickly. Address editing needs more space and fields, so it belongs on the detail view — not crammed into the table.

### API shape (how the backend supports the UI)

The backend returns **two different user shapes** on purpose:

| When | Endpoint | What comes back |
|------|----------|-----------------|
| List page | `GET /api/users` | User summary only + address **count** (no full address data) |
| Detail page | `GET /api/users/{id}` | Full user + **addresses array** |

Address changes use nested routes: `/api/users/{userId}/addresses/{addressId}` — so the parent-child relationship is clear in the URL and matches the UI.

### State management (frontend)

- **TanStack Query** — fetches data from the API and refreshes after save/delete (no Redux)
- **React Hook Form** — handles form input for profile and address edits
- **Snackbars** — confirm successful saves; **dialog** — confirms before deleting an address

### Data storage (backend)

No database for this assessment. Data lives in an in-memory store seeded on startup. All create/update/delete operations work while the server is running; restarting the backend resets to the sample data.

---

## Project layout

```
zappysales-assessment/
├── frontend/          React admin UI
├── backend/           Spring Boot API
├── package.json       Scripts to install & run both
└── README.md
```

---

## API reference (optional)

Base URL: `http://localhost:2026/api`

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/users` | List all users |
| `POST` | `/users` | Create a new user |
| `GET` | `/users/{userId}` | Get one user with addresses |
| `PUT` | `/users/{userId}` | Update user profile |
| `POST` | `/users/{userId}/addresses` | Add address |
| `PUT` | `/users/{userId}/addresses/{addressId}` | Update address |
| `DELETE` | `/users/{userId}/addresses/{addressId}` | Delete address |
