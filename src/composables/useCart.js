import { ref, computed } from 'vue'

const cart = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart.value))
}

export function useCart() {
  const cartCount = computed(() => cart.value.length)
  const cartTotal = computed(() =>
    cart.value.reduce((sum, item) => sum + parseFloat(item.final_price), 0).toFixed(2)
  )

  const addToCart = (item) => {
    const existing = cart.value.find(c => c.id === item.id)
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1
    } else {
      cart.value.push({ ...item, quantity: 1 })
    }
    saveCart()
  }

  const removeFromCart = (itemId) => {
    cart.value = cart.value.filter(c => c.id !== itemId)
    saveCart()
  }

  const updateQuantity = (itemId, quantity) => {
    const item = cart.value.find(c => c.id === itemId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(itemId)
      } else {
        item.quantity = quantity
        saveCart()
      }
    }
  }

  const clearCart = () => {
    cart.value = []
    saveCart()
  }

  return { cart, cartCount, cartTotal, addToCart, removeFromCart, updateQuantity, clearCart }
}
