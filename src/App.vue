<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-gray-800 text-white p-4">
      <div class="max-w-4xl mx-auto flex justify-between items-center">
        <div class="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" class="w-10 h-10 rounded-full object-cover" />
          <span class="text-xl font-bold">Digital Menu</span>
        </div>
        <nav class="flex gap-4 items-center">
          <router-link to="/" class="hover:text-blue-400">Home</router-link>
          <router-link to="/menu" class="hover:text-blue-400">Menu</router-link>
          <template v-if="!isLoggedIn">
            <router-link to="/register" class="hover:text-blue-400">Register</router-link>
            <router-link to="/login" class="hover:text-blue-400">Login</router-link>
          </template>
          <template v-else>
            <router-link to="/dashboard" class="hover:text-blue-400">Dashboard</router-link>
            <router-link to="/cart" class="hover:text-blue-400 flex items-center gap-1">
              Cart <span v-if="cartCount > 0" class="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">{{ cartCount }}</span>
            </router-link>
            <template v-if="userRole === 'admin'">
              <router-link to="/categories" class="hover:text-blue-400">Categories</router-link>
              <router-link to="/menu-items" class="hover:text-blue-400">Menu Items</router-link>
            </template>
            <button @click="logout" class="hover:text-blue-400">Logout</button>
          </template>
        </nav>
      </div>
    </header>
    <main class="flex-1">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from './axios'
import { useCart } from './composables/useCart'

const router = useRouter()
const { cartCount } = useCart()
const isLoggedIn = ref(false)
const userRole = ref('')

const checkLogin = () => {
  isLoggedIn.value = !!localStorage.getItem('token')
  const user = localStorage.getItem('user')
  if (user) {
    userRole.value = JSON.parse(user).role || 'user'
  }
}

onMounted(() => {
  checkLogin()
})

router.afterEach(() => {
  checkLogin()
})

const logout = async () => {
  try {
    await api.post('/logout')
  } catch (e) {}
  localStorage.clear()
  isLoggedIn.value = false
  userRole.value = ''
  router.push('/login')
}
</script>
