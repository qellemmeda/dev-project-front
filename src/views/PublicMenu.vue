<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-2">{{ menu.business?.business_name }}</h1>
      <p class="text-gray-600 mb-6">{{ menu.business?.phone }}</p>

      <!-- Cart Summary -->
      <div class="bg-white p-4 rounded shadow mb-6 flex justify-between items-center">
        <span>Cart: {{ cartCount }} items</span>
        <span class="font-bold">Total: {{ cartTotal }} Birr</span>
      </div>

      <div v-for="(items, categoryName) in itemsByCategory" :key="categoryName" class="mb-6">
        <h2 class="text-xl font-bold mb-3">{{ categoryName }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="item in items" :key="item.id" class="bg-white rounded shadow p-4">
            <img v-if="item.photo" :src="`http://localhost:8000/storage/${item.photo}`" class="w-full h-40 object-cover rounded mb-3" />
            <h3 class="font-bold text-lg">{{ item.item_name }}</h3>
            <p v-if="item.description" class="text-sm text-gray-600 mb-2">{{ item.description }}</p>
            <p class="font-semibold text-blue-600">{{ item.final_price }} Birr (incl. tax)</p>
            <button @click="handleAddToCart(item)" class="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add to Cart</button>
          </div>
        </div>
        <p v-if="items.length === 0" class="p-4 text-gray-500">No items in this category.</p>
      </div>

      <p v-if="!menu.categories || menu.categories.length === 0" class="text-gray-500 text-center mt-8">
        No menu available yet.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { useCart } from '../composables/useCart'

const route = useRoute()
const router = useRouter()
const { addToCart, cartCount, cartTotal } = useCart()
const items = ref([])
const menu = ref({ business: {} })

const itemsByCategory = computed(() => {
  const grouped = {}
  items.value.forEach(item => {
    const catName = item.category?.name || 'Uncategorized'
    if (!grouped[catName]) grouped[catName] = []
    grouped[catName].push(item)
  })
  return grouped
})

const handleAddToCart = (item) => {
  const token = localStorage.getItem('token')
  if (!token) {
    router.push({ path: '/login', query: { redirect: route.fullPath } })
    return
  }
  addToCart(item)
}

onMounted(async () => {
  try {
    const res = await axios.get(`http://localhost:8000/api/public/menu-items?business=${route.params.slug}`)
    items.value = res.data
  } catch (e) {
    console.error('Failed to load menu', e)
  }
})
</script>
