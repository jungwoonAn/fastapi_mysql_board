<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
 
const route = useRoute()
const router = useRouter()
const id = route.params.id

// 로그인한 사용자 정보
const loginUser = ref('red')
 
// 게시글 정보
const post = ref({
  id: '',
  title: '',
  body: '',
  writer: '',
  wdate: ''
})

// 로그인 사용자와 게시글 작성자가 일치하는지 확인
const isWriter = () => {
  return loginUser.value === post.value.writer
}

 
const callAPI = async () => {
  try {
    const result = await api.get(`/posts/${id}`)
    post.value = result.data
  } catch (error) {
    console.error(error)
    alert('게시글 정보를 불러오지 못했습니다.')
    router.push('/posts')
  }
}
 
const onDelete = async () => {
  if (!confirm(`${id}번 게시글을 삭제하시겠습니까?`)) return
 
  try {
    await api.delete(`/posts/${id}`)
    alert('게시글이 삭제되었습니다.')
    router.push('/posts')
  } catch (error) {
    console.error(error)
    alert('게시글 삭제에 실패했습니다.')
  }
}
 
onMounted(callAPI)
</script>
 
<template>
  <div class="my-5">
    <h1 class="text-center mb-4">게시글 정보</h1>
 
    <div v-if="isWriter()" class="text-end mb-3">
      <button class="btn btn-primary me-2"
              @click="router.push(`/posts/update/${id}`)">수정</button>
      <button class="btn btn-danger" @click="onDelete">삭제</button>
    </div>
 
    <div class="card text-start">
      <div class="card-header">[{{ post.id }}] {{ post.title }}</div>
      <div class="card-body">{{ post.body }}</div>
      <div class="card-footer">
        Created on {{ post.wdate?.slice(0, 10) }} by {{ post.writer }}
      </div>
    </div>
 
    <div class="text-end mt-3">
      <button class="btn btn-secondary"
              @click="router.push('/posts')">목록</button>
    </div>
  </div>
</template>
