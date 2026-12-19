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

ShareShelf is built using the MERN stack.

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | Builds the user interface and interactive pages |
| Frontend tooling | Vite | Runs the development server and builds the frontend |
| Routing | React Router | Handles navigation between application pages |
| API communication | Axios | Sends requests from React to the backend |
| Backend | Node.js | Runs the server-side application |
| Backend framework | Express.js | Provides REST API endpoints |
| Database | MongoDB Atlas | Stores user accounts, items, and borrowing requests |
| ODM | Mongoose | Defines data models and communicates with MongoDB |
| Authentication | JSON Web Token (JWT) | Handles authenticated API requests |
| Password security | bcryptjs | Hashes passwords before storing them |
| Code quality | ESLint | Checks frontend code for common issues |
| AI development tool | Code0 | Assisted with code reviews, debugging, and documentation |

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
|   |   |   |-- auth.js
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

The following application workflows were manually tested:

### Completed Tests

- [x] Register and log in with valid user accounts.
- [x] Create items and browse available items.
- [x] Search items and apply category filters.
- [x] Submit borrowing requests with valid dates.
- [x] Approve a Pending request as the item owner.
- [x] Mark approved requests as Borrowed.
- [x] Mark borrowed requests as Returned.
- [x] Verify the returned status from the borrower's account.
- [x] Reject invalid item submissions and display validation feedback.
- [x] Redirect unauthenticated users from protected frontend routes to Login.

### Additional Tests Pending

- [ ] Reject duplicate email registrations and invalid login credentials.
- [ ] Test missing, past, equal, and reversed borrowing dates.
- [ ] Test requests for one's own item and unavailable items.
- [ ] Test overlapping borrowing requests.
- [ ] Reject a Pending request as the item owner.
- [ ] Verify unauthorized users cannot perform owner-only actions.
- [ ] Test malformed IDs, invalid status values, and expired tokens.
- [ ] Test empty search results and combined search/category filters.
- [ ] Verify API error responses and security edge cases.

No automated backend or frontend test suite is configured. The backend `npm test` script is currently a placeholder.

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


## AI Development Experience – Code0

Code0 was used during the development of ShareShelf to assist with code understanding, code reviews, debugging, security improvements, and documentation.

The following five activities describe how Code0 contributed to the development process and how the suggested changes were independently reviewed and verified.

### 1. Backend Code Review

- **Task:** Reviewed `itemController.js` for input validation, error handling, search and category filtering, security concerns, and code quality.
- **How Code0 helped:** Identified potential issues such as weak input validation, invalid category handling, raw regular expressions, and missing security protections.
- **Independent verification:** Reviewed the existing controller logic and checked the suggested findings against the actual implementation.
- **Outcome:** Identified backend improvements and areas requiring additional validation and security checks.

### 2. Borrowing Workflow Review

- **Task:** Reviewed the borrowing request workflow, including date validation, authorization, reservation conflicts, and request status transitions.
- **How Code0 helped:** Analyzed the request creation and status update logic and highlighted possible edge cases, including overlapping reservations and concurrent requests.
- **Independent verification:** Checked the controller logic, model status values, and owner authorization conditions.
- **Outcome:** Improved understanding of the borrowing lifecycle and documented limitations and additional test cases.

### 3. Frontend Code Review

- **Task:** Reviewed frontend forms, authentication handling, API interactions, and user input validation.
- **How Code0 helped:** Identified potential issues involving empty inputs, date handling, stale authentication data, and error feedback.
- **Independent verification:** Reviewed the relevant React components, context, and API service implementation.
- **Outcome:** Identified frontend validation and reliability improvements.

### 4. User Data Privacy Improvement

- **Task:** Investigated unnecessary exposure of user information in item and borrowing request API responses.
- **How Code0 helped:** Identified that API responses included user email and location details even when the frontend only required the user's name and ID.
- **Independent verification:** Checked the affected controller queries and reviewed the final Git diff to confirm that only the required user fields were populated.
- **Outcome:** Updated the backend population queries to return only user names, reducing unnecessary exposure of personal information. The changes were committed and pushed to GitHub.

### 5. Testing and Project Documentation

- **Task:** Prepared a manual testing checklist and reviewed the project README.
- **How Code0 helped:** Assisted with identifying important test scenarios, checking documentation accuracy, and organizing project setup instructions, API details, architecture, and known limitations.
- **Independent verification:** Manually tested the major application workflows, checked API health endpoints, ran frontend ESLint and production build commands, and reviewed the README against the actual project files.
- **Outcome:** Improved project documentation and created a clear distinction between completed manual tests and pending test cases.

Code0 was used as a development assistant. Its suggestions were reviewed against the actual code, and implementation changes were checked before being committed.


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
