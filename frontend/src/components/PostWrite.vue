<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
 
const router = useRouter()
 
const form = reactive({
  title: '',
  body: '',
  writer: 'red'
})
 
const onInsert = async () => {
  if (!form.title.trim()) {
    alert('제목을 입력하세요.')
    return
  }
  if (!form.body.trim()) {
    alert('내용을 입력하세요.')
    return
  }
 
  try {
    await api.post('/posts', form)
    alert('새로운 글이 등록되었습니다.')
    router.push('/posts')
  } catch (error) {
    console.error(error)
    alert('게시글 등록에 실패했습니다.')
  }
}
</script>
 
<template>
  <div class="row my-5">
    <div class="col p-4">
      <h1 class="text-center">게시글 등록</h1>
 
      <form @submit.prevent="onInsert">
        <input v-model="form.title"
               class="form-control my-3"
               placeholder="제목을 입력하세요">
 
        <textarea v-model="form.body"
                  class="form-control"
                  rows="10"
                  placeholder="내용을 입력하세요"></textarea>
 
        <input v-model="form.writer"
               class="form-control my-3"
               placeholder="작성자">
 
        <div class="text-end mt-3">
          <button class="btn btn-primary me-2" type="submit">등록</button>
          <button class="btn btn-secondary"
                  type="button"
                  @click="router.push('/posts')">취소</button>
        </div>
      </form>
    </div>
  </div>
</template>
