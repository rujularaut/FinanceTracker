import sqlite3

def get_connection():
    conn = sqlite3.connect("finance.db")
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            amount REAL NOT NULL,
            type TEXT NOT NULL,         -- 'income' or 'expense'
            category TEXT,              -- auto-assigned
            date TEXT NOT NULL          -- 'YYYY-MM-DD'
        )
    """)
    conn.commit()
    conn.close()