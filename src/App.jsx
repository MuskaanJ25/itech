import { Routes, Route, Link } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Home from './pages/Home';
import Post from './pages/Post';

function App() {
  return (
    <>
      <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold">
            iTech Blog
          </Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      
      <Container>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<Post />} />
        </Routes>
      </Container>
      
      <footer className="mt-5 py-4 bg-light text-center">
        <Container>
          <p className="mb-0 text-muted">&copy; 2025 iTech Blog. Built with React, Express & PostgreSQL.</p>
        </Container>
      </footer>
    </>
  );
}

export default App;