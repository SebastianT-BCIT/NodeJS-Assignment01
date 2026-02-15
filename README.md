# **README.md**

## **Project Overview**

This project is a Node.js + Express server that serves static pages, exposes a projects API, and includes client-side JavaScript to fetch and display project data.  
The assignment demonstrates routing, middleware usage, API design, and frontend interaction with backend endpoints.

---

## **Installation**

### **1. Clone or download the project**

```bash
git clone <repo-url>
cd <project-folder>
```

### **2. Install dependencies**

```bash
npm install
```

---

## **Running the Project**

### **Development mode**

Runs with automatic reload (if nodemon is installed globally or added as a dev dependency):

```bash
npm run dev
```

### **Start (production mode)**

```bash
npm start
```

The server runs at:

```
http://localhost:3000
```

---

## **Middleware Used**

| Middleware                               | Purpose                 |
| ---------------------------------------- | ----------------------- |
| `morgan('dev')`                          | Request logging         |
| `express.static('public')`               | Serves static assets    |
| `express.json()`                         | Parses JSON bodies      |
| `express.urlencoded({ extended: true })` | Parses form submissions |

---

## **Routes**

### **Page Routes (served with `res.sendFile`)**

| Method | Route       | Description           |
| ------ | ----------- | --------------------- |
| GET    | `/`         | Home page             |
| GET    | `/about`    | About page            |
| GET    | `/projects` | Projects listing page |
| GET    | `/contact`  | Contact form page     |

---

### **API Routes (JSON only)**

#### **GET `/api/projects`**

Returns all active projects (`status === true`).

Optional filter:

```
/api/projects?q=keyword
```

Matches:

- title
- tagline
- description
- stack[]
- tags[]

#### **GET `/api/projects/:id`**

Returns a single project by ID (string IDs like `"p-2001"`).

If not found:

```json
{ "error": "Project not found" }
```

#### **404 for unknown API routes**

Any `/api/*` route not defined returns:

```json
{ "error": "Not found" }
```

---

## **Client-Side Behavior (`public/js/projects.js`)**

### **On page load**

- Fetches `/api/projects`
- Renders project cards:
  - title
  - tagline
  - stack chips
  - “Details” button

### **When clicking “Details”**

- Fetches `/api/projects/:id`
- Renders:
  - title
  - tagline
  - description
  - tags chips
  - two images (`images[0]` and `images[1]`)
- Shows an error message if fetch fails

---

## **Notes & Assumptions**

- Project IDs are **strings**, not numbers (e.g., `"p-2001"`).
- Only projects with `"status": true` are returned in the list.
- The server does **not** persist contact form submissions (per assignment instructions).
- Static images referenced in `data.json` must exist under `public/images/...`.
- The API always returns JSON, even for errors.
- No absolute paths are used; all file serving uses `path.join()`.

---
