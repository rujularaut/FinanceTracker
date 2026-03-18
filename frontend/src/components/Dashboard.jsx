import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

const PIE_COLORS  = ["#4fffb0","#4ea8ff","#a78bfa","#ffd166","#ff4e6a","#f97316"];
const MUTED = "#4e5a78";

export default function Dashboard({ summary, transactions }) {
  const pieData = Object.entries(summary.by_category || {})
    .map(([name, value]) => ({ name, value }));

  // last 7 days bar chart
  const last7 = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().split("T")[0];
    const label = d.toLocaleDateString("en-IN", { weekday: "short" });
    const inc = transactions.filter(t => t.date === key && t.type === "income")
                            .reduce((s, t) => s + t.amount, 0);
    const exp = transactions.filter(t => t.date === key && t.type === "expense")
                            .reduce((s, t) => s + t.amount, 0);
    return { label, income: inc, expense: exp };
  });

  const balance = summary.balance || 0;

  return (
    <>
      {/* Stat Cards */}
      <div className="stat-cards">
        <div className="card income">
          <span className="card-icon">↑</span>
          <span className="card-label">Total Income</span>
          <span className="card-value">₹{(summary.total_income || 0).toLocaleString("en-IN")}</span>
          <span className="card-sub">all time</span>
        </div>
        <div className="card expense">
          <span className="card-icon">↓</span>
          <span className="card-label">Total Expense</span>
          <span className="card-value">₹{(summary.total_expense || 0).toLocaleString("en-IN")}</span>
          <span className="card-sub">all time</span>
        </div>
        <div className="card balance">
          <span className="card-icon">=</span>
          <span className="card-label">Balance</span>
          <span className="card-value">₹{Math.abs(balance).toLocaleString("en-IN")}</span>
          <span className="card-sub">{balance >= 0 ? "surplus" : "deficit"}</span>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="chart-container">
        <p className="section-label">Last 7 Days</p>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={last7} barSize={14} barGap={4}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false}/>
            <XAxis dataKey="label" tick={{ fill: MUTED, fontSize: 17, fontFamily: "DM Mono" }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fill: MUTED, fontSize: 18, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} width={50}
              tickFormatter={v => v >= 1000 ? `₹${v/1000}k` : `₹${v}`}/>
            <Tooltip
              contentStyle={{ background: "#0d1120", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontFamily: "DM Mono", fontSize: 13 }}
              labelStyle={{ color: "#eceef4", marginBottom: 4 }}
              formatter={(v, n) => [`₹${v.toLocaleString("en-IN")}`, n]}/>
            <Bar dataKey="income"  fill="#4fffb0" radius={[4,4,0,0]} opacity={0.85}/>
            <Bar dataKey="expense" fill="#ff4e6a" radius={[4,4,0,0]} opacity={0.85}/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      {pieData.length > 0 && (
        <div className="chart-container">
          <p className="section-label">Spending by Category</p>
          <ResponsiveContainer width="100%" height={400}>
  <PieChart>
    <Pie data={pieData} dataKey="value" nameKey="name"
      cx="50%" cy="50%" innerRadius={90} outerRadius={140}
      paddingAngle={3}>
      {pieData.map((_, i) => (
        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="none"/>
      ))}
    </Pie>
    <Tooltip
      contentStyle={{ background: "#0d1120", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontFamily: "JetBrains Mono", fontSize: 14 }}
      formatter={(v) => [`₹${v.toLocaleString("en-IN")}`]}/>
    <Legend
      iconSize={12}
      iconType="circle"
      formatter={(v) => (
        <span style={{
          color: "var(--text)",
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "14px",
          fontWeight: "500"
        }}>
          {v}
        </span>
      )}
    />
  </PieChart>
</ResponsiveContainer>
        </div>
      )}
    </>
  );
}