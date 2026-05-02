<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-3xl mx-auto">
      <h1 class="text-2xl font-bold mb-6">Menu Categories</h1>

      <!-- List -->
      <div class="bg-white rounded shadow">
        <div v-for="cat in categories" :key="cat.id" class="p-4 border-b flex items-center gap-3">
          <img v-if="cat.image" :src="`http://localhost:8000/storage/${cat.image}`" class="w-16 h-16 object-cover rounded" />
          <div>
            <p class="font-semibold text-lg">{{ cat.name }}</p>
            <p class="text-sm text-gray-600">{{ cat.description || 'No description' }}</p>
          </div>
        </div>
        <p v-if="categories.length === 0" class="p-4 text-gray-500 text-center">No categories available yet.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const categories = ref([])

const load = async () => {
  try {
    const res = await axios.get('http://localhost:8000/api/categories')
    categories.value = res.data
  } catch (e) { console.error(e) }
}

onMounted(load)
</script>
