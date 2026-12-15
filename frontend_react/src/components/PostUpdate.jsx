import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Row, Col, Form, Button } from 'react-bootstrap'
import api from '../api'

const PostUpdate = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [form, setForm] = useState({
    title: '',
    body: ''
  })
  const { title, body } = form

  const callAPI = async () => {
    try {
      const result = await api.get(`/posts/${id}`)
      setForm({
        title: result.data.title ?? '',
        body: result.data.body ?? ''
      })
    } catch (error) {
      console.error(error)
      alert('게시글 정보를 불러오지 못했습니다.')
      navigate('/posts')
    }
  }

  useEffect(() => {
    callAPI()
  }, [id])

  const onChangeForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const onUpdate = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('제목을 입력하세요.')
      return
    }
    if (!body.trim()) {
      alert('내용을 입력하세요.')
      return
    }
    if (!window.confirm(`${id}번 게시글을 수정하시겠습니까?`)) return

    try {
      await api.put(`/posts/${id}`, { title, body })
      alert('글이 수정되었습니다.')
      navigate(`/posts/read/${id}`)
    } catch (error) {
      console.error(error)
      alert('게시글 수정에 실패했습니다.')
    }
  }

  return (
    <Row className="my-5">
      <Col className="p-4">
        <h1 className="text-center">게시글 수정</h1>

        <Form onSubmit={onUpdate}>
          <Form.Control
            name="title"
            value={title}
            className="my-3"
            placeholder="제목을 입력하세요"
            onChange={onChangeForm}
          />
          <Form.Control
            name="body"
            value={body}
            as="textarea"
            rows={10}
            placeholder="내용을 입력하세요"
            onChange={onChangeForm}
          />

          <div className="text-end mt-3">
            <Button className="me-2" type="submit">
              수정
            </Button>
            <Button variant="secondary" type="button" onClick={() => navigate(-1)}>
              취소
            </Button>
          </div>
        </Form>
      </Col>
    </Row>
  )
}

export default PostUpdate
