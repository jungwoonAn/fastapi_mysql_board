import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Table } from 'react-bootstrap'
import api from '../api'

const PostList = () => {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const callAPI = async () => {
    setLoading(true)
    try {
      const [postResult, totalResult] = await Promise.all([
        api.get('/posts', { params: { page } }),
        api.get('/posts/total')
      ])

      setPosts(postResult.data)
      setTotal(totalResult.data.total)
      setLastPage(Math.max(1, Math.ceil(totalResult.data.total / 5)))
      setErrorMessage('')
    } catch (error) {
      console.error(error)
      setErrorMessage('게시글 목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    callAPI()
  }, [page])

  if (loading) return <h1 className="text-center my-5">로딩중입니다...</h1>

  return (
    <div className="my-5">
      <h1 className="text-center mb-4">게시글 목록</h1>

      <p>전체 게시글: {total}개</p>
      {errorMessage && <p className="text-danger">{errorMessage}</p>}

      <div className="text-end mb-3">
        <Button onClick={() => navigate('/posts/write')}>글쓰기</Button>
      </div>

      <Table hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Writer</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(`/posts/read/${post.id}`)
                  }}
                >
                  {post.title}
                </a>
              </td>
              <td>{post.writer}</td>
              <td>{post.wdate?.slice(0, 10)}</td>
            </tr>
          ))}
          {posts.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                게시글이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <div className="text-center mt-3">
        <Button
          variant="secondary"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          이전
        </Button>
        <span className="mx-3">
          {page} / {lastPage}
        </span>
        <Button
          variant="secondary"
          disabled={page >= lastPage}
          onClick={() => setPage(page + 1)}
        >
          다음
        </Button>
      </div>
    </div>
  )
}

export default PostList
