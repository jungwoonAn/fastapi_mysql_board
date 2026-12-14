<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
 
const router = useRouter()
const posts = ref([])
const page = ref(1)
const lastPage = ref(1)
const total = ref(0)
const loading = ref(false)
const errorMessage = ref('')
 
const callAPI = async () => {
  loading.value = true
  try {
    const [postResult, totalResult] = await Promise.all([
      api.get('/posts', { params: { page: page.value } }),
      api.get('/posts/total')
    ])
 
    posts.value = postResult.data
total.value = totalResult.data.total
    lastPage.value = Math.max(1, Math.ceil(total.value / 5))
    errorMessage.value = ''
  } catch (error) {
    console.error(error)
    errorMessage.value = '게시글 목록을 불러오지 못했습니다.'
  } finally {
    loading.value = false
  }
}
 
onMounted(callAPI)
watch(page, callAPI)
 
const moveRead = (id) => router.push(`/posts/read/${id}`)
</script>
 
<template>
  <div class="my-5">
    <h1 class="text-center mb-4">게시글 목록</h1>
 
전체 게시글: {{ total }}개
    <p v-if="errorMessage" class="text-danger">{{ errorMessage }}</p>
    <p v-if="loading" class="text-center">로딩중입니다...</p>
 
    <div v-else>
      <div class="text-end mb-3">
        <button class="btn btn-primary"
                @click="router.push('/posts/write')">
          글쓰기
        </button>
      </div>
 
      <table class="table table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Writer</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="post in posts" :key="post.id">
            <td>{{ post.id }}</td>
            <td>
              <a href="#" @click.prevent="moveRead(post.id)">
                {{ post.title }}
              </a>
            </td>
            <td>{{ post.writer }}</td>
            <td>{{ post.wdate?.slice(0, 10) }}</td>
          </tr>
          <tr v-if="posts.length === 0">
            <td colspan="4" class="text-center">게시글이 없습니다.</td>
          </tr>
        </tbody>
      </table>
 
      <div class="text-center mt-3">
        <button class="btn btn-secondary"
                :disabled="page === 1"
                @click="page--">이전</button>
        <span class="mx-3">{{ page }} / {{ lastPage }}</span>
        <button class="btn btn-secondary"
                :disabled="page >= lastPage"
                @click="page++">다음</button>
      </div>
    </div>
  </div>
</template>
