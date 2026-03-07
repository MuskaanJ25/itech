import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';

function CustomNavbar() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  const NavLinks = () => (
    <>
      <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>Home</Nav.Link>
      <Nav.Link as={Link} to="/nitro-studio" onClick={() => setExpanded(false)}>Nitro Studio</Nav.Link>
      <Nav.Link as={Link} to="/hosting" onClick={() => setExpanded(false)}>Hosting</Nav.Link>
      <Nav.Link as={Link} to="/applications" onClick={() => setExpanded(false)}>Applications</Nav.Link>
      <Nav.Link as={Link} to="/migration" onClick={() => setExpanded(false)}>Migration</Nav.Link>
      <Nav.Link as={Link} to="/security" onClick={() => setExpanded(false)}>Security</Nav.Link>
      <Nav.Link 
        as={Link} 
        to="/contact" 
        className="btn-contact rounded" 
        onClick={() => setExpanded(false)}
      >
        Contact
      </Nav.Link>
    </>
  );

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="itech-navbar" expanded={expanded}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          iTech Minus Cyber Matrix
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setExpanded(!expanded)}
        />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <NavLinks />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;