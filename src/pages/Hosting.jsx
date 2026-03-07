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
                    <ListGroup.Item>💰 Lower upfront and ongoing costs</ListGroup.Item>
                    <ListGroup.Item>📈 Automatic scaling based on demand</ListGroup.Item>
                    <ListGroup.Item>🛠️ Managed infrastructure and maintenance</ListGroup.Item>
                    <ListGroup.Item>🔒 Regular security updates and patches</ListGroup.Item>
                    <ListGroup.Item>⚡ Quick deployment and setup</ListGroup.Item>
                    <ListGroup.Item>🎯 Best for standard business applications</ListGroup.Item>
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
                    <ListGroup.Item>🖥️ Dedicated compute and storage resources</ListGroup.Item>
                    <ListGroup.Item>⚙️ Custom configurations and optimizations</ListGroup.Item>
                    <ListGroup.Item>🌍 Enhanced data residency control</ListGroup.Item>
                    <ListGroup.Item>🔐 Isolated security environment</ListGroup.Item>
                    <ListGroup.Item>📊 Predictable performance under load</ListGroup.Item>
                    <ListGroup.Item>🏛️ Best for regulated industries</ListGroup.Item>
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
                  <td><strong>Resources</strong></td>
                  <td>Shared with other tenants</td>
                  <td>Dedicated to your organization</td>
                </tr>
                <tr>
                  <td><strong>Cost</strong></td>
                  <td>Lower monthly cost</td>
                  <td>Higher monthly cost</td>
                </tr>
                <tr>
                  <td><strong>Performance</strong></td>
                  <td>Good for standard workloads</td>
                  <td>Optimized, predictable performance</td>
                </tr>
                <tr>
                  <td><strong>Customization</strong></td>
                  <td>Limited to shared configurations</td>
                  <td>Full customization available</td>
                </tr>
                <tr>
                  <td><strong>Security</strong></td>
                  <td>Multi-tenant security model</td>
                  <td>Single-tenant isolation</td>
                </tr>
                <tr>
                  <td><strong>Data Residency</strong></td>
                  <td>Defined by shared region</td>
                  <td>Selectable per-customer region</td>
                </tr>
                <tr>
                  <td><strong>Scalability</strong></td>
                  <td>Automatic scaling within shared limits</td>
                  <td>Flexible, on-demand scaling</td>
                </tr>
                <tr>
                  <td><strong>Ideal For</strong></td>
                  <td>SMB, growth-stage companies</td>
                  <td>Enterprise, regulated industries</td>
                </tr>
              </tbody>
            </Table>
          </div>
        </Container>
      </section>

      <section className="section section-gray">
        <Container>
          <div className="section-title">
            <h2>Data Residency & Compliance</h2>
            <p className="text-muted">Meeting global data protection and regulatory requirements</p>
          </div>

          <Row>
            <Col xs={12} lg={8} className="mx-auto">
              <Card className="trust-card mb-4">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Why Data Residency Matters</h4>
                </Card.Header>
                <Card.Body>
                  <p className="mb-3">
                    For organizations in regulated industries, knowing exactly where your data resides is 
                    critical. Our Azure hosting solutions provide clear data residency options to help you 
                    meet requirements like:
                  </p>
                  <ul className="list-unstyled">
                    <li className="mb-2">🏛️ <strong>Government Regulations:</strong> FedRAMP, ITAR, CJIS compliance</li>
                    <li className="mb-2">🌍 <strong>International Laws:</strong> GDPR, UK Data Protection Act, APAC regulations</li>
                    <li className="mb-2">🏦 <strong>Financial Regulations:</strong> OCC, FDIC, Basel III requirements</li>
                    <li className="mb-2">🏥 <strong>Healthcare:</strong> HIPAA, HITECH, regional healthcare laws</li>
                  </ul>
                </Card.Body>
              </Card>

              <Row>
                <Col xs={12} md={6} className="mb-3">
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">Shared Hosting Data Residency</h5>
                      <p className="small text-muted mb-2">
                        Data hosted in selected Azure regions with clear documentation.
                      </p>
                      <p className="small text-muted">
                        Suitable for organizations with standard compliance requirements.
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col xs={12} md={6} className="mb-3">
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">Dedicated Hosting Data Residency</h5>
                      <p className="small text-muted mb-2">
                        Choose specific Azure regions per customer deployment.
                      </p>
                      <p className="small text-muted">
                        Designed for strict data sovereignty and residency requirements.
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Infrastructure Security</h2>
            <p className="text-muted">Built on Microsoft Azure's enterprise-grade security</p>
          </div>

          <Row>
            <Col xs={12} md={4} className="mb-4">
              <div className="text-center mb-3">
                <div className="display-4 mb-2">🔒</div>
                <h5 className="h5">Multi-Layer Security</h5>
              </div>
              <p className="small text-muted text-center">
                Network security, application security, and data encryption at rest and in transit.
              </p>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <div className="text-center mb-3">
                <div className="display-4 mb-2">🛡️</div>
                <h5 className="h5">DDoS Protection</h5>
              </div>
              <p className="small text-muted text-center">
                Built-in protection against distributed denial-of-service attacks.
              </p>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <div className="text-center mb-3">
                <div className="display-4 mb-2">🔑</div>
                <h5 className="h5">Identity & Access</h5>
              </div>
              <p className="small text-muted text-center">
                Integration with Azure AD, MFA, and role-based access control.
              </p>
            </Col>
          </Row>

          <div className="text-center mt-5">
            <Button href="/contact" variant="primary" size="lg">
              Discuss Your Hosting Needs
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Hosting;