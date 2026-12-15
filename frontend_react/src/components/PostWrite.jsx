import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col, Form, Button } from 'react-bootstrap'
import api from '../api'

const PostWrite = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    body: '',
    writer: 'red'
  })
  const { title, body, writer } = form

  const onChangeForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value // name 속성과 같은 항목에 값을 넣어줌
    })
  }

  const onInsert = async (e) => {
    e.preventDefault() // 폼 제출 시 페이지 새로고침 방지

    if (!title.trim()) {
      alert('제목을 입력하세요.')
      return
    }
    if (!body.trim()) {
      alert('내용을 입력하세요.')
      return
    }

    try {
      await api.post('/posts', form)
      alert('새로운 글이 등록되었습니다.')
      navigate('/posts')
    } catch (error) {
      console.error(error)
      alert('게시글 등록에 실패했습니다.')
    }
  }

  return (
    <Row className="my-5">
      <Col className="p-4">
        <h1 className="text-center">게시글 등록</h1>

        <Form onSubmit={onInsert}>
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
          <Form.Control
            name="writer"
            value={writer}
            className="my-3"
            placeholder="작성자"
            onChange={onChangeForm}
          />

          <div className="text-end mt-3">
            <Button className="me-2" type="submit">
              등록
            </Button>
            <Button
              variant="secondary"
              type="button"
              onClick={() => navigate('/posts')}
            >
              취소
            </Button>
          </div>
        </Form>
      </Col>
    </Row>
  )
}

export default PostWrite
