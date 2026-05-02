<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-3xl mx-auto">
      <h1 class="text-2xl font-bold mb-4">Welcome, {{ user?.business_name }}</h1>

      <div class="bg-white p-4 rounded shadow mb-4">
        <h2 class="text-lg font-semibold mb-2">Business Info</h2>
        <p><strong>Name:</strong> {{ user?.name }}</p>
        <p><strong>Email:</strong> {{ user?.email }}</p>
        <p><strong>Phone:</strong> {{ user?.phone }}</p>
        <p><strong>TIN:</strong> {{ user?.tin }}</p>
      </div>

      <div class="bg-white p-4 rounded shadow">
        <p class="text-gray-500">Menu features coming soon...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../axios'

const router = useRouter()
const user = ref(null)

onMounted(() => {
  const stored = localStorage.getItem('user')
  if (stored) user.value = JSON.parse(stored)
})

const logout = async () => {
  try {
    await api.post('/logout')
  } catch (e) {}
  localStorage.clear()
  router.push('/login')
}
</script>
