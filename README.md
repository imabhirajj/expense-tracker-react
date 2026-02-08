# Expense Tracker (React)

A simple but well-structured React application to track daily expenses, calculate totals, and filter records by month with persistent storage.

## Features

* Add and delete expenses
* Monthly filtering
* Total expense calculation (derived data)
* Data persistence using browser localStorage
* Clean component architecture
* Responsive minimal UI

## Tech Stack

* React (Hooks)
* JavaScript (ES6+)
* CSS (Flexbox)
* localStorage API

## Concepts Demonstrated

* State lifting & single source of truth
* Controlled components (forms)
* Derived state using `reduce`
* Filtering using `Array.filter`
* Side-effects handled via `useEffect`
* Skipping first render using `useRef`
* Immutable state updates

## Project Structure

src/
components/
ExpenseForm.jsx
ExpenseList.jsx
ExpenseItem.jsx
App.jsx

## How It Works

1. User adds an expense via form
2. Parent component updates central state
3. List renders using `map`
4. Total is recalculated automatically
5. Data is saved to localStorage
6. On refresh, stored data is restored

## Run Locally

```bash
npm install
npm run dev
```

## Future Improvements

* Category filtering
* Charts & analytics
* Backend integration (Node.js + DB)
* Authentication

## Author
Abhiraj Singh
