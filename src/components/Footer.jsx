import React from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-light border-top py-4">
      <Container>
        <Row className="gy-3">
          <Col xs={12} md={6} className="text-center text-md-start">
            <h5 className="fw-bold text-primary mb-2">ITech</h5>
            <p className="text-muted mb-0 small">
              Professional technology solutions for your business needs.
            </p>
          </Col>
          <Col xs={12} md={6} className="text-center text-md-end">
            <p className="text-muted mb-0 small">
              © {currentYear} ITech. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer