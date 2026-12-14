<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
 
const route = useRoute()
const router = useRouter()
const id = route.params.id
 
const form = reactive({
  title: '',
  body: ''
})
 
const callAPI = async () => {
  try {
    const result = await api.get(`/posts/${id}`)
    form.title = result.data.title ?? ''
    form.body = result.data.body ?? ''
  } catch (error) {
    console.error(error)
    alert('게시글 정보를 불러오지 못했습니다.')
    router.push('/posts')
  }
}
 
const onUpdate = async () => {
  if (!form.title.trim()) {
    alert('제목을 입력하세요.')
    return
  }
  if (!form.body.trim()) {
    alert('내용을 입력하세요.')
    return
  }
 
  if (!confirm(`${id}번 게시글을 수정하시겠습니까?`)) return
 
  try {
    await api.put(`/posts/${id}`, {
      title: form.title,
      body: form.body
    })
    alert('글이 수정되었습니다.')
    router.push(`/posts/read/${id}`)
  } catch (error) {
    console.error(error)
    alert('게시글 수정에 실패했습니다.')
  }
}
 
onMounted(callAPI)
</script>
 
<template>
  <div class="row my-5">
    <div class="col p-4">
      <h1 class="text-center">게시글 수정</h1>
 
      <form @submit.prevent="onUpdate">
        <input v-model="form.title"
               class="form-control my-3"
               placeholder="제목을 입력하세요">
 
        <textarea v-model="form.body"
                  class="form-control"
                  rows="10"
                  placeholder="내용을 입력하세요"></textarea>
 
        <div class="text-end mt-3">
          <button class="btn btn-primary me-2" type="submit">수정</button>
          <button class="btn btn-secondary"
                  type="button"
                  @click="router.back()">취소</button>
        </div>
      </form>
    </div>
  </div>
</template>
