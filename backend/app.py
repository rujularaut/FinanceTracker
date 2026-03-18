from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_connection, init_db
from models import categorize
import pandas as pd
import io

app = Flask(__name__)
CORS(app)
init_db()

# ADD transaction
@app.route("/transactions", methods=["POST"])
def add_transaction():
    data = request.json
    category = categorize(data["title"])
    conn = get_connection()
    conn.execute(
        "INSERT INTO transactions (title, amount, type, category, date) VALUES (?,?,?,?,?)",
        (data["title"], data["amount"], data["type"], category, data["date"])
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "Added", "category": category}), 201

# GET all transactions
@app.route("/transactions", methods=["GET"])
def get_transactions():
    conn = get_connection()
    rows = conn.execute("SELECT * FROM transactions ORDER BY date DESC").fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])

# DELETE transaction
@app.route("/transactions/<int:id>", methods=["DELETE"])
def delete_transaction(id):
    conn = get_connection()
    conn.execute("DELETE FROM transactions WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Deleted"})

# GET summary (for dashboard)
@app.route("/summary", methods=["GET"])
def get_summary():
    conn = get_connection()
    df = pd.read_sql_query("SELECT * FROM transactions", conn)
    conn.close()
    if df.empty:
        return jsonify({"total_income": 0, "total_expense": 0, "balance": 0, "by_category": {}})
    
    total_income  = df[df["type"] == "income"]["amount"].sum()
    total_expense = df[df["type"] == "expense"]["amount"].sum()
    by_category   = df[df["type"] == "expense"].groupby("category")["amount"].sum().to_dict()

    return jsonify({
        "total_income":   round(total_income, 2),
        "total_expense":  round(total_expense, 2),
        "balance":        round(total_income - total_expense, 2),
        "by_category":    by_category
    })

from flask import send_file
import io

@app.route("/export", methods=["GET"])
def export_excel():
    conn = get_connection()
    df = pd.read_sql_query("SELECT * FROM transactions", conn)
    conn.close()
    output = io.BytesIO()
    df.to_excel(output, index=False, sheet_name="Transactions")
    output.seek(0)
    return send_file(output, download_name="transactions.xlsx",
                     as_attachment=True, mimetype="application/vnd.ms-excel")

if __name__ == "__main__":
    app.run(debug=True)