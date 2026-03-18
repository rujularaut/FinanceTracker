import { useState } from "react";
import { addTransaction } from "../api";

export default function AddTransaction({ onAdd }) {
  const [form, setForm] = useState({ title: "", amount: "", type: "expense", date: "" });

  const handleSubmit = async () => {
    if (!form.title || !form.amount || !form.date) return;
    await addTransaction({ ...form, amount: parseFloat(form.amount) });
    onAdd();
    setForm({ title: "", amount: "", type: "expense", date: "" });
  };

  return (
    <div className="add-form">
      <input placeholder="Title (e.g. Zomato, Salary)"
        value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
      <input type="number" placeholder="Amount"
        value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
      <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input type="date" value={form.date}
        onChange={e => setForm({...form, date: e.target.value})} />
      <button onClick={handleSubmit}>Add Transaction</button>
    </div>
  );
}