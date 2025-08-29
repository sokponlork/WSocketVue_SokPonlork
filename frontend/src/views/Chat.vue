<template>
  <div style="max-width:720px;margin:20px auto;font-family:system-ui;">
    <header style="display:flex;justify-content:space-between;align-items:center;">
      <h2>Welcome, {{ store.username }}</h2>
      <button @click="logout">Logout</button>
    </header>

    <section style="border:1px solid #ddd;padding:12px;height:60vh;overflow:auto;margin-top:12px;">
      <div v-for="m in messages" :key="m._id" style="margin-bottom:8px;">
        <b>{{ m.sender }}:</b> {{ m.content }}
        <small style="opacity:.6"> • {{ new Date(m.createdAt).toLocaleTimeString() }}</small>
      </div>
    </section>

    <footer style="display:flex;gap:8px;margin-top:12px;">
      <input v-model="message" @keyup.enter="sendMessage" placeholder="Type a message" style="flex:1;" />
      <button @click="sendMessage">Send</button>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { io } from 'socket.io-client';
import axios from 'axios';
import { useAuthStore } from '../store/auth';

const store = useAuthStore();
const API = import.meta.env.VITE_API || 'http://localhost:5000';
const messages = ref([]);
const message = ref('');
const socket = io(API);

onMounted(async () => {
  try {
    const res = await axios.get(`${API}/api/messages`, {
      headers: { Authorization: `Bearer ${store.token}` }
    });
    messages.value = res.data;
  } catch (e) {
    console.error(e);
  }
  socket.on('chatMessage', (msg) => {
    messages.value.push(msg);
  });
});

onBeforeUnmount(() => {
  socket.disconnect();
});

function sendMessage() {
  if (message.value.trim()) {
    socket.emit('chatMessage', { username: store.username, content: message.value });
    message.value = '';
  }
}

function logout() {
  store.logout();
  window.location.href = '/login';
}
</script>
