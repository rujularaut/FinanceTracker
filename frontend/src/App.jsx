import { useEffect, useState } from "react";
import { getTransactions, deleteTransaction, getSummary } from "./api";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Dashboard from "./components/Dashboard";
import "./App.css";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary]           = useState({});
  const [filter, setFilter]             = useState("all");
  const [theme, setTheme]               = useState("dark");

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
  };

  const refresh = async () => {
    const [t, s] = await Promise.all([getTransactions(), getSummary()]);
    setTransactions(t.data);
    setSummary(s.data);
  };

  useEffect(() => { refresh(); }, []);

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    refresh();
  };

  const filtered = transactions.filter(t => {
    if (filter === "all")     return true;
    if (filter === "income")  return t.type === "income";
    if (filter === "expense") return t.type === "expense";
    return true;
  });

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1><span>₹</span> Finance Tracker</h1>
          <p>personal · smart · automated</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button className="theme-toggle" onClick={toggleTheme}>
            <span>{theme === "dark" ? "☀️" : "🌙"}</span>
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <a href="http://127.0.0.1:5000/export" className="export-btn">
            ⬇ Export to Excel
          </a>
        </div>
      </header>

      <main className="app-main">
        <div className="left-col">
          <section className="form-section">
            <p className="section-label">Add Transaction</p>
            <AddTransaction onAdd={refresh} />
          </section>
          <section className="list-section">
            <p className="section-label">Transaction History</p>
            <div className="filter-tabs">
              {["all", "income", "expense"].map(f => (
                <button
                  key={f}
                  className={`filter-tab ${filter === f ? "active" : ""}`}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <TransactionList transactions={filtered} onDelete={handleDelete} />
          </section>
        </div>

        <div className="right-col">
          <Dashboard summary={summary} transactions={transactions} />
        </div>
      </main>
    </div>
  );
}