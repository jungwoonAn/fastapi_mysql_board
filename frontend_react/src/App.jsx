import { Container, Navbar, Nav } from 'react-bootstrap'
import { Route, Routes, useNavigate } from 'react-router-dom'
import HomePage from './components/HomePage'
import PostList from './components/PostList'
import PostWrite from './components/PostWrite'
import PostRead from './components/PostRead'
import PostUpdate from './components/PostUpdate'

const App = () => {
  const navigate = useNavigate()

  return (
    <>
      <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand role="button" onClick={() => navigate('/')}>
            React 게시판
          </Navbar.Brand>
          <Nav>
            <Nav.Link onClick={() => navigate('/posts')}>게시글</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts" element={<PostList />} />
          <Route path="/posts/write" element={<PostWrite />} />
          <Route path="/posts/read/:id" element={<PostRead />} />
          <Route path="/posts/update/:id" element={<PostUpdate />} />
        </Routes>
      </Container>
    </>
  )
}

export default App
