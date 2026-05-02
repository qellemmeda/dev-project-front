<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-3xl mx-auto">
      <h1 class="text-2xl font-bold mb-6">Your Cart</h1>

      <div v-if="cart.length === 0" class="bg-white p-8 rounded shadow text-center">
        <p class="text-gray-500 text-lg">Your cart is empty</p>
        <router-link to="/" class="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Browse Menu</router-link>
      </div>

      <div v-else>
        <div class="bg-white rounded shadow mb-4">
          <div v-for="item in cart" :key="item.id" class="p-4 border-b flex items-center justify-between">
            <div class="flex items-center gap-4">
              <img v-if="item.photo" :src="`http://localhost:8000/storage/${item.photo}`" class="w-16 h-16 object-cover rounded" />
              <div>
                <p class="font-semibold">{{ item.item_name }}</p>
                <p class="text-sm text-gray-600">{{ item.final_price }} Birr</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <button @click="updateQuantity(item.id, item.quantity - 1)" class="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300">-</button>
              <span class="w-8 text-center">{{ item.quantity }}</span>
              <button @click="updateQuantity(item.id, item.quantity + 1)" class="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300">+</button>
              <button @click="removeFromCart(item.id)" class="ml-4 text-red-600 hover:text-red-800">Remove</button>
            </div>
          </div>
        </div>

        <div class="bg-white p-4 rounded shadow flex justify-between items-center">
          <div>
            <p class="text-lg font-semibold">Total: {{ cartTotal }} Birr</p>
            <p class="text-sm text-gray-500">{{ cartCount }} items</p>
          </div>
          <div class="flex gap-3">
            <button @click="clearCart" class="px-4 py-2 border rounded hover:bg-gray-100">Clear Cart</button>
            <button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart'

const { cart, cartCount, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart()
</script>
