import axios from "axios";
const BASE = "http://127.0.0.1:5000";

export const getTransactions = () => axios.get(`${BASE}/transactions`);
export const addTransaction  = (data) => axios.post(`${BASE}/transactions`, data);
export const deleteTransaction = (id) => axios.delete(`${BASE}/transactions/${id}`);
export const getSummary      = () => axios.get(`${BASE}/summary`);