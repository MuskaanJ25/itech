import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import ListGroup from 'react-bootstrap/ListGroup';

function Hosting() {
  return (
    <>
      <header className="page-header">
        <Container>
          <h1>Azure Hosting Solutions</h1>
          <p className="lead mb-0 text-white-50">Flexible, Secure Hosting for Your Business Applications</p>
        </Container>
      </header>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Choose Your Hosting Model</h2>
            <p className="text-muted">Select the approach that fits your organization's needs and compliance requirements</p>
          </div>

          <Row>
            <Col xs={12} lg={6} className="mb-4 mb-lg-0">
              <Card className="trust-card h-100">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Shared Azure Hosting</h4>
                </Card.Header>
                <Card.Body>
                  <p className="mb-4">
                    Cost-effective hosting where multiple applications share infrastructure resources,
                    ideal for growing organizations and standard business applications.
                  </p>
                  <h5 className="h6 mb-3 text-primary">Benefits</h5>
                  <ListGroup variant="flush" className="mb-4">
                    <ListGroup.Item>Lower upfront and ongoing costs</ListGroup.Item>
                    <ListGroup.Item>Automatic scaling based on demand</ListGroup.Item>
                    <ListGroup.Item>Managed infrastructure and maintenance</ListGroup.Item>
                    <ListGroup.Item>Regular security updates and patches</ListGroup.Item>
                    <ListGroup.Item>Quick deployment and setup</ListGroup.Item>
                    <ListGroup.Item>Best for standard business applications</ListGroup.Item>
                  </ListGroup>
                  <Button href="/contact" variant="primary" className="w-100">
                    Get Started with Shared
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} lg={6}>
              <Card className="trust-card h-100 border-warning" style={{ border: '2px solid #d4a843 !important' }}>
                <Card.Header className="text-white" style={{ backgroundColor: '#d4a843 !important' }}>
                  <h4 className="h4 mb-0 text-white">Dedicated Azure Hosting</h4>
                </Card.Header>
                <Card.Body>
                  <p className="mb-4">
                    High-performance environment with dedicated resources and full control, designed for
                    mission-critical applications and organizations with strict compliance requirements.
                  </p>
                  <h5 className="h6 mb-3 text-warning">Benefits</h5>
                  <ListGroup variant="flush" className="mb-4">
                    <ListGroup.Item>Dedicated compute and storage resources</ListGroup.Item>
                    <ListGroup.Item>Custom configurations and optimizations</ListGroup.Item>
                    <ListGroup.Item>Enhanced data residency control</ListGroup.Item>
                    <ListGroup.Item>Isolated security environment</ListGroup.Item>
                    <ListGroup.Item>Predictable performance under load</ListGroup.Item>
                    <ListGroup.Item>Best for regulated industries</ListGroup.Item>
                  </ListGroup>
                  <Button href="/contact" variant="warning" className="w-100 fw-bold">
                    Get Started with Dedicated
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-title">
            <h2>Hosting Comparison</h2>
            <p className="text-muted">Understand the differences to make the right choice</p>
          </div>

          <div className="table-responsive">
            <Table className="itech-table table-hover">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Shared Hosting</th>
                  <th>Dedicated Hosting</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Resource Allocation</td>
                  <td>Shared infrastructure</td>
                  <td>Dedicated resources</td>
                </tr>
                <tr>
                  <td>Cost</td>
                  <td>Lower cost</td>
                  <td>Higher investment</td>
                </tr>
                <tr>
                  <td>Performance</td>
                  <td>Good for standard apps</td>
                  <td>Predictable high performance</td>
                </tr>
                <tr>
                  <td>Scalability</td>
                  <td>Automatic scaling</td>
                  <td>Capacity planning required</td>
                </tr>
                <tr>
                  <td>Security</td>
                  <td>Multi-tenant security</td>
                  <td>Isolated environment</td>
                </tr>
                <tr>
                  <td>Compliance</td>
                  <td>Basic compliance</td>
                  <td>Advanced compliance options</td>
                </tr>
                <tr>
                  <td>Customization</td>
                  <td>Limited</td>
                  <td>Full control</td>
                </tr>
              </tbody>
            </Table>
          </div>
        </Container>
      </section>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Data Residency & Compliance</h2>
            <p className="text-muted">Meet regulatory requirements with geographic data control</p>
          </div>

          <Row>
            <Col xs={12} lg={8} className="mx-auto">
              <Card className="trust-card">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Regional Deployment Options</h4>
                </Card.Header>
                <Card.Body>
                  <p className="mb-4">
                    Choose where your data is stored to comply with regional regulations and data sovereignty requirements.
                  </p>
                  <Row>
                    <Col xs={12} md={6} className="mb-4 mb-md-0">
                      <h5 className="h6 text-primary mb-3">Supported Regions</h5>
                      <ul className="small list-unstyled">
                        <li className="mb-2">United States (East/West)</li>
                        <li className="mb-2">Europe (West/North)</li>
                        <li className="mb-2">Asia Pacific (East/Southeast)</li>
                        <li className="mb-2">Canada (Central/East)</li>
                        <li className="mb-2">Australia (East/Southeast)</li>
                      </ul>
                    </Col>
                    <Col xs={12} md={6}>
                      <h5 className="h6 text-primary mb-3">Compliance Frameworks</h5>
                      <ul className="small list-unstyled">
                        <li className="mb-2"><strong>Government Regulations:</strong> FedRAMP, ITAR, CJIS compliance</li>
                        <li className="mb-2"><strong>International Laws:</strong> GDPR, UK Data Protection Act, APAC regulations</li>
                        <li className="mb-2"><strong>Financial Regulations:</strong> OCC, FDIC, Basel III requirements</li>
                      </ul>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-title">
            <h2>Security Features</h2>
            <p className="text-muted">Enterprise-grade security built into every hosting tier</p>
          </div>

          <Row>
            <Col xs={12} md={4} className="mb-4">
              <div className="text-center mb-3">
                <div className="display-4 mb-2 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                  </svg>
                </div>
                <h5 className="h5">Multi-Layer Security</h5>
              </div>
              <p className="small text-muted text-center">
                Network firewalls, web application firewalls, and DDoS protection
              </p>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <div className="text-center mb-3">
                <div className="display-4 mb-2 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0c-.69 0-1.843.265-2.928.56-1.11.3-2.229.655-2.887.87a1.54 1.54 0 0 0-1.044 1.262c-.596 4.477.787 7.795 2.465 9.99a11.775 11.775 0 0 0 2.517 2.453 7.159 7.159 0 0 0 1.048.625c.28.132.581.24.829.24s.548-.108.829-.24a7.158 7.158 0 0 0 1.048-.625 11.777 11.777 0 0 0 2.517-2.453c1.678-2.195 3.061-5.513 2.465-9.99a1.541 1.541 0 0 0-1.044-1.263 62.467 62.467 0 0 0-2.887-.87C9.843.266 8.69 0 8 0z"/>
                  </svg>
                </div>
                <h5 className="h5">DDoS Protection</h5>
              </div>
              <p className="small text-muted text-center">
                Automatic threat detection and mitigation across global infrastructure
              </p>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <div className="text-center mb-3">
                <div className="display-4 mb-2 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>
                  </svg>
                </div>
                <h5 className="h5">Data Encryption</h5>
              </div>
              <p className="small text-muted text-center">
                AES-256 encryption at rest and TLS 1.3 in transit
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section trust-section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12} lg={8}>
              <h2 className="text-white mb-3">Not Sure Which Hosting Model to Choose?</h2>
              <p className="text-white-50 mb-4">
                Our team can help assess your requirements and recommend the best hosting solution
                for your organization's needs, compliance requirements, and budget.
              </p>
              <Button href="/contact" variant="warning" size="lg" className="fw-bold text-dark">
                Schedule a Consultation
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Hosting;