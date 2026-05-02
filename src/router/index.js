import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Register from '../views/Register.vue'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Categories from '../views/Categories.vue'
import MenuItems from '../views/MenuItems.vue'
import MenuItemsPublic from '../views/MenuItemsPublic.vue'
import PublicMenu from '../views/PublicMenu.vue'
import Cart from '../views/Cart.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/register', component: Register },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/categories', component: Categories},
  { path: '/menu-items', component: MenuItems },
  { path: '/menu', component: MenuItemsPublic },
  { path: '/menu/:slug', component: PublicMenu },
  { path: '/cart', component: Cart},
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
