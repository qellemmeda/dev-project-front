<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white p-6 rounded shadow">
      <h2 class="text-xl font-bold mb-4 text-center">Register</h2>

      <div v-if="msg" class="bg-green-100 p-3 rounded mb-3 text-sm">
        {{ msg }}
      </div>

      <form @submit.prevent="register">
        <input v-model="form.name" placeholder="Full Name" class="w-full mb-3 p-2 border rounded" required />
        <input v-model="form.email" type="email" placeholder="Email" class="w-full mb-3 p-2 border rounded" required />
        <input v-model="form.phone" placeholder="Phone" class="w-full mb-3 p-2 border rounded" required />
        <input v-model="form.business_name" placeholder="Business Name" class="w-full mb-3 p-2 border rounded" required />
        <input v-model="form.tin" placeholder="TIN" class="w-full mb-3 p-2 border rounded" required />
        <input v-model="form.password" type="password" placeholder="Password (min 8 chars)" class="w-full mb-4 p-2 border rounded" required minlength="8" />
        <button type="submit" class="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Register</button>
      </form>

      <p class="mt-3 text-center text-sm">
        Have account? <router-link to="/login" class="text-blue-600">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../axios'

const router = useRouter()
const form = ref({ name: '', email: '', phone: '', business_name: '', tin: '', password: '' })
const msg = ref('')

const register = async () => {
  try {
    const res = await api.post('/register', form.value)
    msg.value = `Success! Email: ${res.data.credentials.email}, Password: ${res.data.credentials.password}`
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    setTimeout(() => router.push('/dashboard'), 3000)
  } catch (err) {
    alert(err.response?.data?.errors ? Object.values(err.response.data.errors).flat().join(', ') : 'Error')
  }
}
</script>
