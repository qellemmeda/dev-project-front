<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Hero -->
    <section class="bg-blue-600 text-white text-center py-16">
      <h1 class="text-4xl font-bold mb-4">Welcome to Digital Menu</h1>
      <p class="text-xl mb-6">Browse our delicious menu and order with ease</p>
    </section>

    <!-- Menu Section -->
    <section class="max-w-4xl mx-auto p-6">
      <h2 class="text-2xl font-bold mb-6">Our Menu</h2>

      <!-- Search -->
      <input v-model="search" @input="loadItems" placeholder="Search items or categories..." class="w-full mb-6 p-3 border rounded" />

      <!-- Items grouped by category -->
      <div v-for="(items, categoryName) in itemsByCategory" :key="categoryName" class="mb-8">
        <h3 class="text-xl font-bold mb-4">{{ categoryName }}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="item in items" :key="item.id" class="bg-white rounded shadow p-4">
            <img v-if="item.photo" :src="`http://localhost:8000/storage/${item.photo}`" class="w-full h-40 object-cover rounded mb-3" />
            <h4 class="font-bold text-lg">{{ item.item_name }}</h4>
            <p v-if="item.description" class="text-sm text-gray-600 mb-2">{{ item.description }}</p>
            <p class="font-semibold text-blue-600">{{ item.final_price }} Birr (incl. tax)</p>
            <button @click="handleAddToCart(item)" class="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add to Cart</button>
          </div>
        </div>
      </div>

      <p v-if="Object.keys(itemsByCategory).length === 0 && !loading" class="text-gray-500 text-center mt-8">No items available yet.</p>
      <p v-if="loading" class="text-gray-500 text-center mt-8">Loading menu...</p>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white text-center p-4 mt-auto">
      <p>&copy; 2026 Digital Menu. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useCart } from '../composables/useCart'

const router = useRouter()
const { addToCart } = useCart()
const items = ref([])
const search = ref('')
const loading = ref(true)

const itemsByCategory = computed(() => {
  const grouped = {}
  items.value.forEach(item => {
    const catName = item.category?.name || 'Uncategorized'
    if (!grouped[catName]) grouped[catName] = []
    grouped[catName].push(item)
  })
  return grouped
})

const loadItems = async () => {
  try {
    loading.value = true
    const res = await axios.get('http://localhost:8000/api/menu-items', { params: { search: search.value } })
    items.value = res.data
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}

const handleAddToCart = (item) => {
  const token = localStorage.getItem('token')
  if (!token) {
    router.push({ path: '/login', query: { redirect: router.currentRoute.value.fullPath } })
    return
  }
  addToCart(item)
}

onMounted(loadItems)
</script>
