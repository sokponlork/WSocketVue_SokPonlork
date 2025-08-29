<template>
  <div style="max-width:420px;margin:40px auto;font-family:system-ui;">
    <h2>Login</h2>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <input v-model="username" placeholder="Username" />
      <input v-model="password" placeholder="Password" type="password" />
      <button @click="loginUser">Login</button>
      <p>Don't have an account? <router-link to="/register">Register</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth';

const router = useRouter();
const store = useAuthStore();
const username = ref('');
const password = ref('');

async function loginUser() {
  try {
    await store.login(username.value, password.value);
    router.push('/chat');
  } catch (e) {
    alert('Login failed');
  }
}
</script>
