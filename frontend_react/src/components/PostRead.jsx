import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button, Card } from 'react-bootstrap'
import api from '../api'

const PostRead = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  // 로그인한 사용자 정보
  const loginUser = 'red'

  // 게시글 정보
  const [post, setPost] = useState({
    id: '',
    title: '',
    body: '',
    writer: '',
    wdate: ''
  })
  const { title, body, writer, wdate } = post

  const callAPI = async () => {
    try {
      const result = await api.get(`/posts/${id}`)
      setPost(result.data)
    } catch (error) {
      console.error(error)
      alert('게시글 정보를 불러오지 못했습니다.')
      navigate('/posts')
    }
  }

  useEffect(() => {
    callAPI()
  }, [id])

  const onDelete = async () => {
    if (!window.confirm(`${id}번 게시글을 삭제하시겠습니까?`)) return

    try {
      await api.delete(`/posts/${id}`)
      alert('게시글이 삭제되었습니다.')
      navigate('/posts')
    } catch (error) {
      console.error(error)
      alert('게시글 삭제에 실패했습니다.')
    }
  }

  return (
    <div className="my-5">
      <h1 className="text-center mb-4">게시글 정보</h1>

      {loginUser === writer && (
        <div className="text-end mb-3">
          <Button className="me-2" onClick={() => navigate(`/posts/update/${id}`)}>
            수정
          </Button>
          <Button variant="danger" onClick={onDelete}>
            삭제
          </Button>
        </div>
      )}

      <Card className="text-start">
        <Card.Header>
          [{post.id}] {title}
        </Card.Header>
        <Card.Body>{body}</Card.Body>
        <Card.Footer>
          Created on {wdate?.slice(0, 10)} by {writer}
        </Card.Footer>
      </Card>

      <div className="text-end mt-3">
        <Button variant="secondary" onClick={() => navigate('/posts')}>
          목록
        </Button>
      </div>
    </div>
  )
}

export default PostRead
