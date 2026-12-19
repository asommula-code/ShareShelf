# ShareShelf

ShareShelf is a full-stack community resource-sharing application built with React and Express. It allows users to list items they want to share, browse available community resources, request borrowing periods, and manage request approvals and item handovers.

## Problem Statement

Useful household items, tools, books, and equipment are often purchased for occasional use and remain unused afterward. ShareShelf provides a simple way for people in a community to share those resources instead of buying duplicate items.

## Solution

ShareShelf provides:

- User registration and login.
- Public item browsing and item details.
- Search and category filtering.
- Protected item submission.
- Date-based borrowing requests.
- Owner-controlled approval and rejection.
- Handover and return confirmation.
- A personal view of incoming and outgoing borrowing requests.

## Implemented Features

### Accounts

- User registration with name, email, password, and location.
- Password hashing with bcrypt.
- Login with JWT authentication.
- Protected routes on the frontend.
- Bearer-token authentication for protected API requests.
- Profile retrieval for the authenticated user.
- Logout through browser storage cleanup.

### Item Sharing

- Create an item with title, description, category, condition, optional image URL, and location.
- Browse items marked as available.
- Search items by title or description.
- Filter items by category or location.
- View an item's details and owner name.

### Borrow Requests

- Select a start date and end date for an item.
- Submit borrowing requests as an authenticated user.
- Prevent requests for the user's own item.
- Prevent requests for unavailable items.
- Detect overlapping Approved or Borrowed reservations.
- View incoming and outgoing requests.
- Approve or reject Pending requests.
- Mark Approved requests as Borrowed.
- Mark Borrowed requests as Returned.

## Technology Stack

### Frontend

- Runtime dependencies:
  - `@tailwindcss/vite`
  - `axios`
  - `lucide-react`
  - `react`
  - `react-dom`
  - `react-router-dom`
  - `recharts`
  - `tailwindcss`
- Development dependencies:
  - `@eslint/js`
  - `@types/react`
  - `@types/react-dom`
  - `@vitejs/plugin-react`
  - `eslint`
  - `eslint-plugin-react-hooks`
  - `eslint-plugin-react-refresh`
  - `globals`
  - `vite`

### Backend

- Runtime dependencies:
  - `bcryptjs`
  - `cors`
  - `dotenv`
  - `express`
  - `jsonwebtoken`
  - `mongoose`
- Development dependency:
  - `nodemon`

The root `package.json` is not an application workspace manifest. It currently contains only the `mongodb` package.

## Project Folder Structure

```text
ShareShelf/
|-- README.md
|-- package.json                 # MongoDB dependency only
|-- client/
|   |-- eslint.config.js
|   |-- index.html
|   |-- public/
|   |   |-- favicon.svg
|   |   `-- icons.svg
|   |-- src/
|   |   |-- assets/
|   |   |   |-- hero.png
|   |   |   |-- react.svg
|   |   |   `-- vite.svg
|   |   |-- context/
|   |   |   `-- AuthContext.jsx
|   |   |-- pages/
|   |   |   |-- Home.jsx
|   |   |   |-- AddItem.jsx
|   |   |   |-- ItemDetails.jsx
|   |   |   |-- Login.jsx
|   |   |   |-- Register.jsx
|   |   |   `-- MyRequests.jsx
|   |   |-- services/
|   |   |   `-- api.js
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |   |-- main.jsx
|   |   |-- AddItem.css
|   |   |-- Home.css
|   |   |-- ItemDetails.css
|   |   `-- MyRequests.css
|   |-- package.json
|   `-- vite.config.js
`-- server/
    |-- config/
    |   `-- db.js
    |-- controllers/
    |   |-- authController.js
    |   |-- userController.js
    |   |-- itemController.js
    |   `-- borrowRequestController.js
    |-- middleware/
    |   `-- authMiddleware.js
    |-- models/
    |   |-- User.js
    |   |-- Item.js
    |   `-- BorrowRequest.js
    |-- routes/
    |   |-- authRoutes.js
    |   |-- userRoutes.js
    |   |-- itemRoutes.js
    |   `-- borrowRequestRoutes.js
    |-- app.js
    |-- server.js
    |-- package-lock.json
    `-- package.json
```

## Architecture and Application Workflow

ShareShelf uses a separate React client and Express API:

```text
Browser
  -> React page
  -> Axios API service
  -> Express route
  -> JWT authentication middleware, where required
  -> Controller
  -> Mongoose model
  -> MongoDB
```

The frontend stores the JWT and the basic user profile in browser `localStorage`. Axios adds the token to protected API requests through the request interceptor.

The backend uses Mongoose collections for users, items, and borrow requests. Each borrow request records the item, borrower, owner, start date, end date, and current status.

## Prerequisites

- Node.js and npm
- MongoDB, either local or hosted
- Two terminals for separate frontend and backend processes

## Installation

Clone or open the repository, then install dependencies in both application directories.

### Backend Terminal

```powershell
cd server
npm install
```

Run this terminal from the ShareShelf repository root. The backend API is started from `server`, not from the repository root.

Create `server/.env` using the variable names listed below. Do not commit real secret values.

Start the API with Nodemon:

```powershell
npm run dev
```

Or start it directly:

```powershell
npm start
```

The server defaults to port `5000`.

### Frontend Terminal

```powershell
cd client
npm install
npm run dev
```

Run this terminal from the ShareShelf repository root. The frontend is started from `client`.

Vite prints the local frontend address when the development server starts.

Create `client/.env` or `client/.env.local` as needed and set `VITE_API_URL` to the backend origin and API base.

Frontend build and lint commands:

```powershell
npm run build
npm run lint
npm run preview
```

## Environment Variables

### Backend: `server/.env`

```env
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-random-long-secret>
PORT=5000
```

- `MONGO_URI`: MongoDB connection string used by Mongoose.
- `JWT_SECRET`: Secret used to sign and verify JWT access tokens.
- `PORT`: Optional backend listen port. It defaults to `5000`.

### Frontend: `client/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

- `VITE_API_URL`: Full backend API base URL used by Axios. It must include the `/api` prefix because frontend requests begin with paths such as `/auth/login`, `/items`, and `/requests`.

The repository's existing `.env` files are excluded by the root `.gitignore`. Never add real credentials or secrets to README or source files.

## API Endpoints

### Health

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `GET` | `/` | Public | Confirm that the API is reachable |
| `GET` | `/api/health` | Public | Return server health status |

### Authentication and Users

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create a user account |
| `POST` | `/api/auth/login` | Public | Authenticate and return a JWT |
| `GET` | `/api/users/profile` | Bearer token required | Return the authenticated user's profile |

### Items

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/items` | Bearer token required | Create an item |
| `GET` | `/api/items` | Public | Browse available items |
| `GET` | `/api/items/:id` | Public | Get one item |

`GET /api/items` accepts optional `search`, `category`, and `location` query parameters.

### Borrow Requests

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/requests` | Bearer token required | Create a borrowing request |
| `GET` | `/api/requests/my` | Bearer token required | Get requests for or by the authenticated user |
| `PATCH` | `/api/requests/:id/status` | Bearer token required; item owner only | Approve or reject a Pending request |
| `PATCH` | `/api/requests/:id/borrowed` | Bearer token required; item owner only | Mark an Approved request as Borrowed |
| `PATCH` | `/api/requests/:id/returned` | Bearer token required; item owner only | Mark a Borrowed request as Returned |

## Data Models

### User

- Name
- Unique email
- Hashed password
- Location
- Optional profile image
- Trust score

### Item

- Title
- Description
- Category
- Condition
- Optional image URL
- Owner
- Location
- Availability
- Creation and update timestamps

### Borrow Request

- Item
- Borrower
- Owner
- Start date
- End date
- Status
- Creation and update timestamps

Supported request statuses are `Pending`, `Approved`, `Rejected`, `Borrowed`, `Returned`, and `Cancelled`.

## Manual Testing

No automated test suite is configured in the repository. The backend `npm test` script is currently a placeholder, and the frontend has no test script or test suite.

### Source Reviews Completed

The following reviews were completed without claiming a runtime test pass:

- Reviewed registration, login, item, frontend route, borrow request, and ownership code.
- Reviewed server routes and Mongoose schemas.
- Reviewed item and request population projections.
- Verified the privacy implementation: item owner and request participant email fields are excluded from the inspected item-list, item-detail, and request-history population queries.
- Verified populated borrower and owner `_id` values remain available to `MyRequests.jsx`.
- Confirmed login and registration response code was left unchanged.

### Manual Tests Still Pending

Before submission, perform these runtime tests:

### Accounts

- [ ] Register with valid details.
- [ ] Reject duplicate email addresses.
- [ ] Reject missing fields and invalid passwords.
- [ ] Login with valid credentials.
- [ ] Reject invalid credentials.
- [ ] Logout and verify protected routes redirect to Login.
- [ ] Refresh after login and verify session behavior.
- [ ] Use a malformed or expired token and verify protected API calls fail securely.

### Items

- [ ] Create an item with every required field.
- [ ] Reject whitespace-only or missing required fields.
- [ ] Reject invalid categories or conditions through API calls.
- [ ] Confirm the item appears in the available-item list.
- [ ] Open item details and verify owner name and item information.
- [ ] Confirm item owner email addresses are not returned.

### Search and Filters

- [ ] Search by title and description text.
- [ ] Test mixed-case searches.
- [ ] Filter by every supported category.
- [ ] Combine category and search filters.
- [ ] Test no-match and empty-list states.

### Borrow Requests

- [ ] Submit a request with valid future dates.
- [ ] Reject missing, past, equal, or reversed dates.
- [ ] Reject requests for the user's own item.
- [ ] Reject requests for unavailable items.
- [ ] Confirm overlapping Approved or Borrowed requests are detected.

### Request Status

- [ ] Approve a Pending request as the item owner.
- [ ] Reject a Pending request as the item owner.
- [ ] Prevent a borrower or unrelated user from approving or rejecting.
- [ ] Mark an Approved request as Borrowed.
- [ ] Mark a Borrowed request as Returned.
- [ ] Verify invalid status transitions are rejected.

### Security and Error Handling

- [ ] Call protected endpoints without a token.
- [ ] Use another user's request ID for owner actions.
- [ ] Submit malformed ObjectIds and invalid status values.
- [ ] Confirm 400, 401, 403, 404, and 409 responses are displayed appropriately.
- [ ] Verify API responses do not expose passwords or database errors.

## Known Limitations

- Item creation currently checks only that required values are truthy; category and condition validation is mainly handled by Mongoose enums, and invalid values can reach the database validation path.
- Item validation also does not trim or length-limit title, description, location, or image URL values in the controller.
- Registration and item controller error responses may include or map database details inconsistently; invalid IDs can also be handled as server errors in some paths.
- Search values are converted directly into regular expressions in the current server implementation.
- Item browsing and request history do not provide server-side pagination.
- Overlap checks are not protected by a database transaction or atomic reservation mechanism.
- `isAvailable` is not updated during approval, borrowing, or return transitions.
- The workflow does not currently implement borrower cancellation.
- Implemented status transitions are Pending to Approved or Rejected, Approved to Borrowed, and Borrowed to Returned. `Cancelled` exists in the schema but has no route or controller transition.
- Returned and Rejected requests are terminal in the controller state checks.
- Marking an item Borrowed or Returned does not change item availability.
- The borrow date check rejects past starts and requires end after start, but it is handled with JavaScript `Date` objects rather than schema-level date validation.
- There is no explicit CORS origin allowlist or global API rate limiting.
- Authentication is based on browser `localStorage` and does not include a global expired-token logout interceptor.
- The frontend uses HTML and local date checks in addition to backend validation.
- There is no automated backend or frontend test suite.

## CodeZero Activities

CodeZero reviews and changes performed during this project session include:

- Reviewed item creation, filtering, error handling, and security in `itemController.js`.
- Reviewed the borrow request controller, schema, routes, and status transitions.
- Reviewed frontend form validation, loading states, authentication, and request flows.
- Created a manual submission-test checklist.
- Reviewed README and project structure accuracy.
- Added a privacy improvement to item and borrow request population queries:
  - Item list and item detail responses now populate only `owner.name`.
  - Request history responses now populate only `borrower.name` and `owner.name`.
  - Populated `_id` values remain available for ownership checks in `MyRequests.jsx`.
  - Login and registration responses were not changed.
- No application code beyond those population projections was modified for the privacy review.

## Future Improvements

- Add centralized request validation and field-level error responses.
- Escape search expressions and enforce search-length limits.
- Add server-side pagination and sorting.
- Add atomic overlap prevention and MongoDB transactions.
- Synchronize item availability with borrowing status transitions.
- Add borrower cancellation and a complete status-transition state machine.
- Add inline frontend validation and timezone-safe date utilities.
- Add an expired-session interceptor and secure authentication state validation.
- Add explicit CORS configuration and API rate limiting.
- Add security headers and request-size limits.
- Add backend integration tests and frontend component/end-to-end tests.
- Replace the placeholder root package setup or add workspace scripts for starting both applications.
- Add `.env.example` files without real values.
- Replace the generated client README with project-specific documentation.

## Application Screenshots

### Home Page
![ShareShelf Home Page](screenshots/home.png)

### Login Page
![ShareShelf Login Page](screenshots/login.png)

### Registration Page
![ShareShelf Registration Page](screenshots/register.png)

### Add Item Page
![ShareShelf Add Item Page](screenshots/add-item.png)

### Item Details Page
![ShareShelf Item Details Page](screenshots/item-details.png)

### My Requests Page
![ShareShelf My Requests Page](screenshots/my-requests.png)
