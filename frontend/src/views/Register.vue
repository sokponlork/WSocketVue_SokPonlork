<template>
  <div style="max-width:420px;margin:40px auto;font-family:system-ui;">
    <h2>Register</h2>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <input v-model="username" placeholder="Username" />
      <input v-model="password" placeholder="Password" type="password" />
      <button @click="registerUser">Create Account</button>
      <p>Already have an account? <router-link to="/login">Login</router-link></p>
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

async function registerUser() {
  try {
    await store.register(username.value, password.value);
    alert('Registered! Now log in.');
    router.push('/login');
  } catch (e) {
    alert('Registration failed');
  }
}
</script>
