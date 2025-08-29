import { defineStore } from 'pinia';
import axios from 'axios';

const API = import.meta.env.VITE_API || 'http://localhost:5000';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    username: localStorage.getItem('username') || ''
  }),
  actions: {
    async login(username, password) {
      const res = await axios.post(`${API}/api/auth/login`, { username, password });
      this.token = res.data.token;
      this.username = res.data.username;
      localStorage.setItem('token', this.token);
      localStorage.setItem('username', this.username);
    },
    async register(username, password) {
      await axios.post(`${API}/api/auth/register`, { username, password });
    },
    logout() {
      this.token = '';
      this.username = '';
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    }
  }
});
