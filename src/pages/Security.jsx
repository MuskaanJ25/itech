import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';

function Security() {
  return (
    <>
      <header className="page-header">
        <Container>
          <h1>Security & Data Privacy</h1>
          <p className="lead mb-0 text-white-50">Enterprise-Grade Protection for Your Sensitive Business Data</p>
        </Container>
      </header>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Security Built for Regulated Industries</h2>
            <p className="text-muted">
              For 27 years, US departments, banks, and military organizations have trusted us
              with their most critical data and applications.
            </p>
          </div>

          <Row className="align-items-center mb-5">
            <Col xs={12} lg={6} className="mb-4 mb-lg-0">
              <Card className="trust-card">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Our Security Commitment</h4>
                </Card.Header>
                <Card.Body>
                  <p className="mb-3">
                    Security is not an afterthought—it's foundational to everything we build. Our
                    platforms are designed from the ground up to meet the rigorous requirements
                    of regulated industries.
                  </p>
                  <ListGroup variant="flush">
                    <ListGroup.Item><strong>Defense in Depth:</strong> Multiple layers of security controls</ListGroup.Item>
                    <ListGroup.Item><strong>Zero Trust Architecture:</strong> Verify everything, trust nothing</ListGroup.Item>
                    <ListGroup.Item><strong>Proactive Monitoring:</strong> 24/7 threat detection and response</ListGroup.Item>
                    <ListGroup.Item><strong>Continuous Compliance:</strong> Regular audits and assessments</ListGroup.Item>
                    <ListGroup.Item><strong>Security-First Culture:</strong> Everyone is responsible for security</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} lg={6}>
              <Row>
                <Col xs={6} className="mb-4 text-center">
                  <div className="display-4 mb-2 text-primary fw-bold">GOV</div>
                  <h5 className="h6">US Government</h5>
                  <p className="small text-muted">FedRAMP Ready</p>
                </Col>
                <Col xs={6} className="mb-4 text-center">
                  <div className="display-4 mb-2 text-primary fw-bold">FIN</div>
                  <h5 className="h6">Banking</h5>
                  <p className="small text-muted">SOC 2 Type II</p>
                </Col>
                <Col xs={6} className="mb-4 text-center">
                  <div className="display-4 mb-2 text-primary fw-bold">MIL</div>
                  <h5 className="h6">Military</h5>
                  <p className="small text-muted">Defense Standards</p>
                </Col>
                <Col xs={6} className="mb-4 text-center">
                  <div className="display-4 mb-2 text-primary fw-bold">HLT</div>
                  <h5 className="h6">Healthcare</h5>
                  <p className="small text-muted">HIPAA Compliant</p>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-title">
            <h2>Data Protection</h2>
            <p className="text-muted">Comprehensive measures to protect your data at every stage</p>
          </div>

          <Row>
            <Col xs={12} md={4} className="mb-4">
              <Card className="trust-card h-100">
                <Card.Header className="text-white">
                  <h5 className="h5 mb-0 text-white">Encryption</h5>
                </Card.Header>
                <Card.Body>
                  <h6 className="h6 mb-3">Encryption at Rest</h6>
                  <p className="small text-muted mb-3">
                    All data stored encrypted using AES-256 encryption standards,
                    protecting against unauthorized access to storage media.
                  </p>
                  <h6 className="h6 mb-3">Encryption in Transit</h6>
                  <p className="small text-muted">
                    TLS 1.3 encryption for all data transmissions, ensuring data
                    remains protected during network transfers.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4} className="mb-4">
              <Card className="trust-card h-100">
                <Card.Header className="text-white">
                  <h5 className="h5 mb-0 text-white">Data Residency</h5>
                </Card.Header>
                <Card.Body>
                  <h6 className="h6 mb-3">Geographic Control</h6>
                  <p className="small text-muted mb-3">
                    Choose where your data is stored to meet regulatory requirements
                    and data sovereignty laws in your region.
                  </p>
                  <h6 className="h6 mb-3">Transparency</h6>
                  <p className="small text-muted">
                    Clear documentation of data locations and transfer paths,
                    supporting your compliance documentation needs.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4} className="mb-4">
              <Card className="trust-card h-100">
                <Card.Header className="text-white">
                  <h5 className="h5 mb-0 text-white">Access Control</h5>
                </Card.Header>
                <Card.Body>
                  <h6 className="h6 mb-3">Role-Based Access</h6>
                  <p className="small text-muted mb-3">
                    Granular permissions ensure users access only the data and functions
                    necessary for their roles.
                  </p>
                  <h6 className="h6 mb-3">Authentication</h6>
                  <p className="small text-muted">
                    Multi-factor authentication, SSO integration, and strong password
                    policies to prevent unauthorized access.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-gray">
        <Container>
          <div className="section-title">
            <h2>Compliance Frameworks</h2>
            <p className="text-muted">Meeting the rigorous standards of regulated industries</p>
          </div>

          <Row>
            <Col xs={12} lg={8} className="mx-auto">
              <Row>
                <Col xs={12} md={6} className="mb-4">
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">SOC 2 Type II</h5>
                      <p className="small text-muted mb-2">
                        Comprehensive controls for security, availability, processing
                        integrity, confidentiality, and privacy.
                      </p>
                      <strong className="small">Covered:</strong>{' '}
                      <span className="small text-muted">Security, Availability</span>
                    </Card.Body>
                  </Card>
                </Col>

                <Col xs={12} md={6} className="mb-4">
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">HIPAA</h5>
                      <p className="small text-muted mb-2">
                        Healthcare data protection compliant with HIPAA Privacy
                        and Security Rules for PHI handling.
                      </p>
                      <strong className="small">Covered:</strong>{' '}
                      <span className="small text-muted">Healthcare, PHI</span>
                    </Card.Body>
                  </Card>
                </Col>

                <Col xs={12} md={6} className="mb-4">
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">FedRAMP</h5>
                      <p className="small text-muted mb-2">
                        Federal Risk and Authorization Management Program authorization
                        for cloud services for government use.
                      </p>
                      <strong className="small">Covered:</strong>{' '}
                      <span className="small text-muted">Government agencies</span>
                    </Card.Body>
                  </Card>
                </Col>

                <Col xs={12} md={6} className="mb-4">
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">GDPR</h5>
                      <p className="small text-muted mb-2">
                        General Data Protection Regulation compliance for data
                        protection and privacy for EU data subjects.
                      </p>
                      <strong className="small">Covered:</strong>{' '}
                      <span className="small text-muted">EU data subjects</span>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <Card className="trust-card mt-4">
                <Card.Header className="text-white">
                  <h5 className="h5 mb-0 text-white">Continuous Compliance</h5>
                </Card.Header>
                <Card.Body>
                  <p className="small text-muted">
                    Compliance is not a one-time achievement. We maintain rigorous ongoing
                    assessment programs including regular penetration testing, vulnerability
                    scanning, and third-party audits to ensure continuous adherence to
                    security standards and regulatory requirements.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Security Infrastructure</h2>
            <p className="text-muted">Built on Microsoft Azure's enterprise security foundation</p>
          </div>

          <Row>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M1.146 8A4.002 4.002 0 0 0 4.977 12.017c.26.008.516.018.764.027.134.01.289.019.449.019.163 0 .313-.01.447-.019.248-.009.503-.02.763-.027A4.002 4.002 0 0 0 11.146 8V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5V8z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Network Security</h5>
                <ul className="small text-left text-muted list-unstyled">
                  <li className="mb-2">Network segmentation</li>
                  <li className="mb-2">DDoS protection</li>
                  <li className="mb-2">Firewall rules</li>
                  <li className="mb-2">Virtual network isolation</li>
                </ul>
              </div>
            </Col>

            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1v6z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Application Security</h5>
                <ul className="small text-left text-muted list-unstyled">
                  <li className="mb-2">Secure coding practices</li>
                  <li className="mb-2">Input validation</li>
                  <li className="mb-2">Output encoding</li>
                  <li className="mb-2">Dependency management</li>
                </ul>
              </div>
            </Col>

            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Monitoring & Logging</h5>
                <ul className="small text-left text-muted list-unstyled">
                  <li className="mb-2">Real-time monitoring</li>
                  <li className="mb-2">Comprehensive logging</li>
                  <li className="mb-2">Alert systems</li>
                  <li className="mb-2">Incident response</li>
                </ul>
              </div>
            </Col>

            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Identity Management</h5>
                <ul className="small text-left text-muted list-unstyled">
                  <li className="mb-2">Azure AD integration</li>
                  <li className="mb-2">Multi-factor authentication</li>
                  <li className="mb-2">Single sign-on (SSO)</li>
                  <li className="mb-2">Privileged access management</li>
                </ul>
              </div>
            </Col>

            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M4.318 6.318a4.5 4.5 0 0 0 0 6.364L12 20.364l7.682-7.682a4.5 4.5 0 0 0-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 0 0-6.364 0z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Data Security</h5>
                <ul className="small text-left text-muted list-unstyled">
                  <li className="mb-2">Encryption at rest</li>
                  <li className="mb-2">Encryption in transit</li>
                  <li className="mb-2">Key management</li>
                  <li className="mb-2">Data classification</li>
                </ul>
              </div>
            </Col>

            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V9H3V2a1 1 0 0 1 1-1h5.5v2z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Audit & Compliance</h5>
                <ul className="small text-left text-muted list-unstyled">
                  <li className="mb-2">Audit trails</li>
                  <li className="mb-2">Compliance reporting</li>
                  <li className="mb-2">Policy enforcement</li>
                  <li className="mb-2">Regular assessments</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section trust-section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12} lg={8}>
              <h2 className="text-white mb-3">Trusted Across Regulated Industries</h2>
              <p className="text-white-50 mb-4">
                Our security-first approach has earned the trust of organizations that cannot afford
                to compromise on data protection. From US government departments to financial
                institutions and military organizations, we deliver the security our clients require.
              </p>
              <Button href="/contact" variant="warning" size="lg" className="fw-bold">
                Discuss Your Security Requirements
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Security;