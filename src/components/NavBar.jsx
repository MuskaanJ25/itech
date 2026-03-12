import React, { useState } from 'react'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Container from 'react-bootstrap/Container'

function NavBar() {
  const [expanded, setExpanded] = useState(false)

  return (
    <Navbar 
      bg="white" 
      expand="lg" 
      sticky="top" 
      expanded={expanded}
      className="navbar-shadow"
    >
      <Container>
        <Navbar.Brand href="/" className="fw-bold text-primary">
          ITech
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="navbar-nav" 
          onClick={() => setExpanded(expanded ? false : 'expanded')}
        />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              href="#home" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              Home
            </Nav.Link>
            <Nav.Link 
              href="#features" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              Features
            </Nav.Link>
            <Nav.Link 
              href="#about" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              About
            </Nav.Link>
            <Nav.Link 
              href="#contact" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <style>{`
        .navbar-shadow {
          box-shadow: 0 2px 4px rgba(0,0,0,0.08);
        }
        .navbar-brand {
          font-size: 1.5rem;
          color: #0f4c81 !important;
        }
        .nav-link-custom {
          color: #6b7280;
          font-weight: 500;
          margin: 0 0.5rem;
          padding: 0.5rem 1rem !important;
          border-radius: 6px;
          transition: all 0.3s ease;
        }
        .nav-link-custom:hover {
          color: #0f4c81 !important;
          background-color: #f1f5f9;
        }
        .nav-link-custom.active {
          color: #0f4c81 !important;
          background-color: #e0e7ff;
        }
        @media (max-width: 991.98px) {
          .nav-link-custom {
            display: block;
            padding: 0.75rem 1rem !important;
            margin: 0.25rem 0;
          }
        }
      `}</style>
    </Navbar>
  )
}

export default NavBar