import React from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function CustomFooter() {
  return (
    <footer className="itech-footer mt-auto">
      <Container>
        <Row>
          <Col xs={12} md={3} className="mb-4 mb-md-0">
            <h5 className="text-white fw-bold">iTech Minus Cyber Matrix</h5>
            <p className="mb-0 small text-white-50">
              Trusted partner for secure business application platforms since 1997.
            </p>
          </Col>
          <Col xs={6} md={3} className="mb-4 mb-md-0">
            <h5>Solutions</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/nitro-studio">Nitro Studio</Link></li>
              <li className="mb-2"><Link to="/hosting">Azure Hosting</Link></li>
              <li className="mb-2"><Link to="/applications">Applications</Link></li>
              <li className="mb-2"><Link to="/migration">Migration Services</Link></li>
            </ul>
          </Col>
          <Col xs={6} md={3} className="mb-4 mb-md-0">
            <h5>Company</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/security">Security & Privacy</Link></li>
              <li className="mb-2"><Link to="/contact">Contact Us</Link></li>
            </ul>
          </Col>
          <Col xs={12} md={3} className="mb-4 mb-md-0">
            <h5>Get in Touch</h5>
            <p className="mb-2 small">
              <strong>California, USA</strong><br />
              27 Years of Excellence
            </p>
            <Link to="/contact" className="btn btn-sm btn-warning fw-bold">
              Contact Us →
            </Link>
          </Col>
        </Row>
        <div className="footer-bottom">
          <p className="mb-0 small text-white-50">
            © {new Date().getFullYear()} iTech Minus Cyber Matrix Private Limited. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default CustomFooter;