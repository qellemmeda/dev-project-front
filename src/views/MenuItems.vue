<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-3xl mx-auto">
      <h1 class="text-2xl font-bold mb-4">Menu Items</h1>

      <!-- Add Form -->
      <div class="bg-white p-4 rounded shadow mb-4">
        <label for="category" class="block text-sm font-medium mb-1">Choose a category:</label>
        <select id="category" v-model="form.category_id" class="w-full mb-2 p-2 border rounded">
          <option value="" disabled>Select Category</option>
          <option value="1">Breakfast</option>
          <option value="2">Lunch</option>
          <option value="3">Dinner</option>
          <option value="4">Snack</option>
          <option value="5">Soft Drink</option>
          <option value="6">Alcohol</option>
          <option value="7">Hot Drink</option>
         
         
        </select>
        <input v-model="form.item_name" placeholder="Item name" class="w-full mb-2 p-2 border rounded" />
        <textarea v-model="form.description" placeholder="Description (optional)" class="w-full mb-2 p-2 border rounded"></textarea>
        <input v-model="form.price" type="number" placeholder="Price" class="w-full mb-2 p-2 border rounded" />
        <input v-model="form.tax_percentage" type="number" placeholder="Tax % (default 15)" class="w-full mb-2 p-2 border rounded" />
        <input type="file" @change="onFileChange" class="w-full mb-2 p-2 border rounded" />
        <img v-if="imagePreview" :src="imagePreview" class="w-20 h-20 object-cover mb-2 rounded" />
        <button @click="saveItem" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {{ editing ? 'Update' : 'Add' }} Item
        </button>
        <button v-if="editing" @click="cancelEdit" class="ml-2 px-4 py-2 border rounded">Cancel</button>
      </div>

      <!-- Category List -->
      <div class="bg-white p-4 rounded shadow mb-4">
        <h3 class="font-bold mb-2">Available Categories</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-2">
          <span v-for="cat in categories" :key="cat.id" class="bg-gray-100 px-2 py-1 rounded text-sm text-center">{{ cat.name }}</span>
        </div>
      </div>

      <!-- Search -->
      <input v-model="search" placeholder="Search items..." class="w-full mb-4 p-2 border rounded" @input="loadItems" />

      <!-- List -->
      <div class="bg-white rounded shadow">
        <div v-for="item in items" :key="item.id" class="p-4 border-b flex justify-between items-center">
          <div>
            <p class="font-semibold">{{ item.item_name }}</p>
            <p class="text-sm text-gray-600">{{ item.category?.name }} - {{ item.final_price }} Birr (incl. tax)</p>
          </div>
          <div class="flex gap-2">
            <button @click="editItem(item)" class="text-blue-600">Edit</button>
            <button @click="deleteItem(item.id)" class="text-red-600">Delete</button>
          </div>
        </div>
        <p v-if="items.length === 0" class="p-4 text-gray-500">No items yet.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../axios'

const items = ref([])
const categories = ref([
  { id: 1, name: 'Breakfast' },
  { id: 2, name: 'Lunch' },
  { id: 3, name: 'Dinner' },
  { id: 4, name: 'Snack' },
  { id: 5, name: 'Soft Drink' },
  { id: 6, name: 'Alcohol' },
  { id: 7, name: 'Hot Drink' },
  { id: 8, name: 'Dessert' },
  { id: 9, name: 'Salad' },
  { id: 10, name: 'Soup' },
])
const search = ref('')
const form = ref({ category_id: null, item_name: '', description: '', price: '', tax_percentage: 15 })
const editing = ref(false)
const editId = ref(null)
const selectedFile = ref(null)
const imagePreview = ref(null)

const loadItems = async () => {
  try {
    const res = await api.get('/menu-items', { params: { search: search.value } })
    items.value = res.data
  } catch (e) { console.error(e) }
}

const onFileChange = (e) => {
  selectedFile.value = e.target.files[0]
  imagePreview.value = URL.createObjectURL(e.target.files[0])
}

const saveItem = async () => {
  if (!form.value.item_name || !form.value.price || !form.value.category_id) {
    return alert('Fill required fields')
  }
  
  const formData = new FormData()
  formData.append('category_id', form.value.category_id)
  formData.append('item_name', form.value.item_name)
  formData.append('description', form.value.description)
  formData.append('price', form.value.price)
  formData.append('tax_percentage', form.value.tax_percentage)
  if (selectedFile.value) formData.append('photo', selectedFile.value)

  try {
    if (editing.value) {
      await api.post(`/menu-items/${editId.value}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    } else {
      await api.post('/menu-items', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    }
    form.value = { category_id: null, item_name: '', description: '', price: '', tax_percentage: 15 }
    selectedFile.value = null
    imagePreview.value = null
    editing.value = false
    editId.value = null
    loadItems()
  } catch (e) { console.error(e) }
}

const editItem = (item) => {
  form.value = { 
    category_id: item.category_id, 
    item_name: item.item_name, 
    description: item.description,
    price: item.price, 
    tax_percentage: item.tax_percentage 
  }
  editing.value = true
  editId.value = item.id
}

const cancelEdit = () => {
  form.value = { category_id: null, item_name: '', description: '', price: '', tax_percentage: 15 }
  selectedFile.value = null
  imagePreview.value = null
  editing.value = false
  editId.value = null
}

const deleteItem = async (id) => {
  if (confirm('Delete this item?')) {
    try {
      await api.delete(`/menu-items/${id}`)
      loadItems()
    } catch (e) { console.error(e) }
  }
}

onMounted(loadItems)
</script>
