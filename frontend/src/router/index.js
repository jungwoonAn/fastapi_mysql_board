import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import PostList from '../components/PostList.vue'
import PostWrite from '../components/PostWrite.vue'
import PostRead from '../components/PostRead.vue'
import PostUpdate from '../components/PostUpdate.vue'
 
const routes = [
  { path: '/', component: HomePage },
  { path: '/posts', component: PostList },
  { path: '/posts/write', component: PostWrite },
  { path: '/posts/read/:id', component: PostRead },
  { path: '/posts/update/:id', component: PostUpdate }
]
 
const router = createRouter({
  history: createWebHistory(),
  routes
})
 
export default router
