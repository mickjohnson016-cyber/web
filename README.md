# Sagie Ventures — Preview Guide

## How to Run Locally

### Requirements
- [Node.js](https://nodejs.org) version 16 or higher

### Step 1 — Download
Click the green **Code** button on GitHub and select **Download ZIP** and extract it.

### Step 2 — Setup Config
1. Find `config.example.js` in the root folder
2. Copy it into the `js/` folder and rename it to `config.js`
3. Fill in the values provided by the developer:
```js
const SUPABASE_URL = "provided by developer";
const SUPABASE_ANON_KEY = "provided by developer";
```

### Step 3 — Install & Run
Open terminal in the project folder:
```bash
npm install
npm run dev
```
Then open: http://localhost:3000

## What Works
- All pages and navigation
- Property listings from live database
- Contact form delivers to business email
- All images and styling

---

### Note
The backend (Supabase) is live in the cloud — you do not need to set up any server.
Just fill in the config file and run the project.
