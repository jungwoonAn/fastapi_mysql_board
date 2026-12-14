<script setup>
import { useRouter } from 'vue-router'
 
const router = useRouter()
</script>
 
<template>
  <nav class="navbar navbar-expand navbar-dark bg-primary">
    <div class="container">
      <a class="navbar-brand" href="#" @click.prevent="router.push('/')">
        Vue 게시판
      </a>
      <div class="navbar-nav">
        <a class="nav-link" href="#" @click.prevent="router.push('/posts')">
          게시글
        </a>
      </div>
    </div>
  </nav>
 
  <main class="container">
    <RouterView />
  </main>
</template>
