<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white p-6 rounded shadow">
      <h2 class="text-xl font-bold mb-4 text-center">Login</h2>

      <form @submit.prevent="login">
        <input v-model="form.email" type="email" placeholder="Email" class="w-full mb-3 p-2 border rounded" required />
        <input v-model="form.password" type="password" placeholder="Password" class="w-full mb-4 p-2 border rounded" required />
        <button type="submit" class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Login</button>
      </form>

      <p class="mt-3 text-center text-sm">
        No account? <router-link to="/register" class="text-blue-600">Register</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../axios'

const route = useRoute()
const router = useRouter()
const form = ref({ email: '', password: '' })

const login = async () => {
  try {
    const res = await api.post('/login', form.value)
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    const redirect = route.query.redirect || '/dashboard'
    router.push(redirect)
  } catch (err) {
    alert(err.response?.data?.message || 'Login failed')
  }
}
</script>
