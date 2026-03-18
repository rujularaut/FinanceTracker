# ₹ Finance Tracker

A full-stack personal finance tracking web app built with Flask, SQLite, and React — featuring auto-categorization, data visualization, and Excel export.

![Finance Tracker Dashboard - Dark Mode](screenshot1.png)
![Finance Tracker Dashboard - Light Mode](screenshot2.png)

## Features

- Add income and expense transactions
- Auto-categorizes transactions by keyword (Zomato → food, Nykaa → shopping, etc.)
- Dashboard with balance, income and expense summary cards
- Bar chart showing last 7 days of activity
- Donut chart showing spending by category
- Filter transactions by All / Income / Expense
- Export all transactions to Excel (.xlsx)
- Light and dark theme toggle

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Recharts, Axios |
| Backend | Python, Flask, Flask-CORS |
| Database | SQLite |
| Data | Pandas, openpyxl |

## Project Structure
```
finance-tracker/
├── backend/
│   ├── app.py          # Flask REST API (5 routes)
│   ├── database.py     # SQLite connection and schema
│   └── models.py       # Auto-categorization logic
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       └── components/
│           ├── AddTransaction.jsx
│           ├── Dashboard.jsx
│           └── TransactionList.jsx
└── README.md
```

## Getting Started

### Backend
```bash
cd backend
pip install flask flask-cors pandas openpyxl
python app.py
```
Flask runs at `http://127.0.0.1:5000`

### Frontend
```bash
cd frontend
npm install
npm start
```
React runs at `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /transactions | Fetch all transactions |
| POST | /transactions | Add a new transaction |
| DELETE | /transactions/:id | Delete a transaction |
| GET | /summary | Get income, expense, balance and category breakdown |
| GET | /export | Download transactions as Excel file |

## Auto-Categorization

Transactions are automatically categorized at insert time based on title keywords:

| Category | Keywords |
|---|---|
| food | zomato, swiggy, blinkit, restaurant... |
| shopping | amazon, flipkart, nykaa, myntra... |
| transport | uber, ola, petrol, metro... |
| utilities | electricity, wifi, airtel, jio... |
| health | pharmacy, doctor, apollo, gym... |
| entertainment | netflix, spotify, prime... |
| income | salary, stipend, freelance, bonus... |