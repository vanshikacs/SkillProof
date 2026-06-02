import axios from 'axios';
export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
export const api = axios.create({ baseURL: API_BASE, timeout: 15000 });
export async function safeRequest(fn){ try { const res = await fn(); return { data: res.data, error: null }; } catch(e){ return { data:null, error:e?.response?.data?.message || e.message || 'Request failed' }; } }
