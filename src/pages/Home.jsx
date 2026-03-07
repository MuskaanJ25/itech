import React from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Accordion from 'react-bootstrap/Accordion';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col xs={12} lg={7} className="text-center text-lg-start">
              <h1 className="mb-3">Secure Business Application Platforms</h1>
              <p className="mb-4">
                27 years of expertise delivering no-code/low-code business solutions trusted by US departments,
                banks, and military organizations across California and beyond.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center justify-content-lg-start">
                <Button as={Link} to="/contact" variant="primary" size="lg">
                  Get Started
                </Button>
                <Button as={Link} to="/nitro-studio" variant="outline-light" size="lg">
                  Explore Nitro Studio
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Company Trust Section - Most Prominent on Mobile */}
      <section className="trust-section section">
        <Container>
          <div className="section-title">
            <h2>Trusted by Regulated Industries</h2>
            <p className="text-white-50">For 27 years, organizations have trusted us with their most critical business applications</p>
          </div>
          <Row>
            <Col xs={12} md={4} className="mb-4">
              <div className="trust-stat">
                <div className="stat-number">27</div>
                <div className="stat-label">Years in Business</div>
              </div>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <div className="trust-stat">
                <div className="stat-number">CA</div>
                <div className="stat-label">California, USA Based</div>
              </div>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <div className="trust-stat">
                <div className="stat-number">99%</div>
                <div className="stat-label">Client Retention Rate</div>
              </div>
            </Col>
          </Row>
          <Row className="mt-4">
            <Col xs={12} md={6} lg={3} className="mb-3">
              <Card className="trust-card text-center">
                <Card.Body>
                  <h5 className="text-primary mb-3">US Departments</h5>
                  <p className="small text-muted">Trusted by various US government departments for secure, compliant solutions.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-3">
              <Card className="trust-card text-center">
                <Card.Body>
                  <h5 className="text-primary mb-3">Financial Institutions</h5>
                  <p className="small text-muted">Banks and financial services rely on our secure data handling and compliance.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-3">
              <Card className="trust-card text-center">
                <Card.Body>
                  <h5 className="text-primary mb-3">Military & Defense</h5>
                  <p className="small text-muted">Military organizations trust our platforms for critical operations.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-3">
              <Card className="trust-card text-center">
                <Card.Body>
                  <h5 className="text-primary mb-3">SOC 2 & HIPAA</h5>
                  <p className="small text-muted">Compliant frameworks for regulated industry requirements.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Nitro Studio Preview */}
      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Nitro Studio Platform</h2>
            <p>Powerful no-code/low-code platform for building business applications on SharePoint</p>
          </div>
          <Row className="align-items-center">
            <Col xs={12} lg={6} className="mb-4 mb-lg-0">
              <h3 className="h4 mb-3">Build Applications Without Code</h3>
              <ul className="list-unstyled">
                <li className="mb-2">SharePoint On-Premises & Online Support</li>
                <li className="mb-2">Drag-and-Drop Application Builder</li>
                <li className="mb-2">Pre-built Templates & Components</li>
                <li className="mb-2">Enterprise-Grade Governance</li>
                <li className="mb-2">Role-Based Access Control</li>
              </ul>
              <Button as={Link} to="/nitro-studio" variant="primary" className="mt-3">
                Learn More →
              </Button>
            </Col>
            <Col xs={12} lg={6}>
              <Card className="border-0 shadow">
                <Card.Body className="p-4">
                  <h4 className="mb-3 text-primary">Why Nitro Studio?</h4>
                  <p className="mb-2"><strong>For Business Users:</strong> Create applications without IT dependency</p>
                  <p className="mb-2"><strong>For IT Teams:</strong> Govern and control app development</p>
                  <p><strong>For Organizations:</strong> Rapid innovation with enterprise security</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Applications Preview */}
      <section className="section section-gray">
        <Container>
          <div className="section-title">
            <h2>Pre-Built Business Applications</h2>
            <p>Deploy-ready solutions that accelerate your digital transformation</p>
          </div>
          <Row>
            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h4 className="h5 mb-3">Nitro IT Help Desk</h4>
                  <p className="small mb-3">Comprehensive ticket management with automated routing, SLA tracking, and reporting.</p>
                  <Button as={Link} to="/applications" variant="outline-primary" size="sm">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h4 className="h5 mb-3">Nitro Purchasing</h4>
                  <p className="small mb-3">Streamlined procurement workflow with approval chains, vendor management, and budget tracking.</p>
                  <Button as={Link} to="/applications" variant="outline-primary" size="sm">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h4 className="h5 mb-3">Nitro HR Help Desk</h4>
                  <p className="small mb-3">Employee support portal for HR inquiries, onboarding, requests, and document management.</p>
                  <Button as={Link} to="/applications" variant="outline-primary" size="sm">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Hosting Solutions */}
      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Azure Hosting Solutions</h2>
            <p>Flexible hosting models to match your infrastructure and compliance needs</p>
          </div>
          <Row>
            <Col xs={12} md={6} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h4 className="h4 mb-3">Shared Azure Hosting</h4>
                  <p className="small mb-3">Cost-effective solution with managed infrastructure</p>
                  <ul className="small list-unstyled mb-3">
                    <li>Lower upfront costs</li>
                    <li>Automatic scaling</li>
                    <li>Managed security updates</li>
                  </ul>
                  <Button as={Link} to="/hosting" variant="primary" size="sm">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={6} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h4 className="h4 mb-3">Dedicated Azure Hosting</h4>
                  <p className="small mb-3">High-performance environment with full control</p>
                  <ul className="small list-unstyled mb-3">
                    <li>Dedicated resources</li>
                    <li>Custom configurations</li>
                    <li>Enhanced data residency control</li>
                  </ul>
                  <Button as={Link} to="/hosting" variant="primary" size="sm">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Migration Services */}
      <section className="section section-gray">
        <Container>
          <div className="section-title">
            <h2>Migration & Modernization</h2>
            <p>Smooth transitions to modern platforms with minimal disruption</p>
          </div>
          <Row>
            <Col xs={12} lg={8} className="mx-auto">
              <Accordion>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>SharePoint Upgrades & Migrations</Accordion.Header>
                  <Accordion.Body>
                    Expert guidance for upgrading SharePoint versions and migrating on-premises deployments to SharePoint Online,
                    ensuring data integrity, permissions preservation, and business continuity.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Azure Modernization</Accordion.Header>
                  <Accordion.Body>
                    Transform legacy applications into modern, cloud-native solutions leveraging Azure services for better
                    scalability, security, and cost-efficiency.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>Zero-Downtime Migration Strategies</Accordion.Header>
                  <Accordion.Body>
                    Our proven methodologies ensure your business operations continue seamlessly throughout the migration
                    process with comprehensive testing and rollback procedures.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>Post-Migration Support</Accordion.Header>
                  <Accordion.Body>
                    Ongoing support and optimization services after migration to ensure your new environment performs
                    optimally and delivers maximum value.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
              <div className="text-center mt-4">
                <Button as={Link} to="/migration" variant="primary" size="lg">
                  Start Your Migration Journey
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Security Preview */}
      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Security & Data Privacy</h2>
            <p>Enterprise-grade protection for your sensitive business data</p>
          </div>
          <Row>
            <Col xs={12} sm={6} md={3} className="mb-4">
              <div className="security-feature">
                <div className="security-icon">
                  <div className="display-4 text-primary mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                    </svg>
                  </div>
                </div>
                <h5 className="h6">End-to-End Encryption</h5>
                <p className="small text-muted">Data encrypted at rest and in transit</p>
              </div>
            </Col>
            <Col xs={12} sm={6} md={3} className="mb-4">
              <div className="security-feature">
                <div className="security-icon">
                  <div className="display-4 text-primary mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5H4.5z"/>
                    </svg>
                  </div>
                </div>
                <h5 className="h6">Data Residency</h5>
                <p className="small text-muted">Control where your data is stored</p>
              </div>
            </Col>
            <Col xs={12} sm={6} md={3} className="mb-4">
              <div className="security-feature">
                <div className="security-icon">
                  <div className="display-4 text-primary mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M8 0c-.69 0-1.843.265-2.928.56-1.11.3-2.229.655-2.887.87a1.54 1.54 0 0 0-1.044 1.262c-.596 4.477.787 7.795 2.465 9.99a11.775 11.775 0 0 0 2.517 2.453 7.159 7.159 0 0 0 1.048.625c.28.132.581.24.829.24s.548-.108.829-.24a7.158 7.158 0 0 0 1.048-.625 11.777 11.777 0 0 0 2.517-2.453c1.678-2.195 3.061-5.513 2.465-9.99a1.541 1.541 0 0 0-1.044-1.263 62.467 62.467 0 0 0-2.887-.87C9.843.266 8.69 0 8 0zm0 5e-5c.69 0 1.843.265 2.928.56 1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.775 11.775 0 0 1-2.517 2.453 7.159 7.159 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7.158 7.158 0 0 1-1.048-.625 11.777 11.777 0 0 1-2.517-2.453c-1.678-2.195-3.061-5.513-2.465-9.99a1.541 1.541 0 0 1 1.044-1.263 62.467 62.467 0 0 1 2.887-.87C6.157.266 7.31 0 8 0z"/>
                    </svg>
                  </div>
                </div>
                <h5 className="h6">Access Controls</h5>
                <p className="small text-muted">Granular permissions and RBAC</p>
              </div>
            </Col>
            <Col xs={12} sm={6} md={3} className="mb-4">
              <div className="security-feature">
                <div className="security-icon">
                  <div className="display-4 text-primary mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M2.5 4A2.5 2.5 0 0 0 0 6.5v8A2.5 2.5 0 0 0 2.5 17h9a2.5 2.5 0 0 0 2.5-2.5v-4A2.5 2.5 0 0 0 11.5 6h-1A1.5 1.5 0 0 1 9 4.5h-1A1.5 1.5 0 0 0 6.5 6H5.5A1.5 1.5 0 0 1 4 4.5h-1z"/>
                      <path d="M14 4.5v-.5a1 1 0 0 0-1-1H1a1 1 0 0 0-1 1v.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2zM3 3h8a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5v-1A.5.5 0 0 1 3 3z"/>
                    </svg>
                  </div>
                </div>
                <h5 className="h6">Compliance Ready</h5>
                <p className="small text-muted">SOC 2, HIPAA, and more</p>
              </div>
            </Col>
          </Row>
          <div className="text-center mt-4">
            <Button as={Link} to="/security" variant="outline-primary" size="lg">
              Explore Security Features
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="section trust-section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12} lg={8}>
              <h2 className="text-white mb-3">Ready to Transform Your Business Applications?</h2>
              <p className="text-white-50 mb-4">
                Join hundreds of organizations that trust iTech Minus Cyber Matrix for secure, scalable,
                and compliant business solutions.
              </p>
              <Button as={Link} to="/contact" variant="warning" size="lg" className="fw-bold">
                Request a Consultation
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Home;