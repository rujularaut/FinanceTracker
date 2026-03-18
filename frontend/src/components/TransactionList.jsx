import { deleteTransaction } from "../api";

export default function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return <p className="empty">No transactions yet. Add one above!</p>;
  }

  return (
    <ul className="transaction-list">
      {transactions.map(t => (
        <li key={t.id} className={`transaction-item ${t.type}`}>
          <div className="transaction-info">
            <span className="transaction-title">{t.title}</span>
            <span className="transaction-category">{t.category}</span>
            <span className="transaction-date">{t.date}</span>
          </div>
          <div className="transaction-right">
            <span className="transaction-amount">
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </span>
            <button className="delete-btn" onClick={() => onDelete(t.id)}>🗑</button>
          </div>
        </li>
      ))}
    </ul>
  );
}