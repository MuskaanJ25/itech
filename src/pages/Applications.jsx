import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Accordion from 'react-bootstrap/Accordion';

function Applications() {
  return (
    <>
      <header className="page-header">
        <Container>
          <h1>Pre-Built Applications</h1>
          <p className="lead mb-0 text-white-50">Deploy-Ready Business Solutions Built on Nitro Studio</p>
        </Container>
      </header>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Accelerate Your Digital Transformation</h2>
            <p className="text-muted">
              Our pre-built applications are developed with 27 years of industry expertise, 
              designed to address common business challenges across organizations.
            </p>
          </div>

          <Row>
            {/* Nitro IT Help Desk */}
            <Col xs={12} lg={4} className="mb-4 mb-lg-0">
              <Card className="trust-card h-100">
                <Card.Header className="text-white">
                  <h3 className="h4 mb-0 text-white">Nitro IT Help Desk</h3>
                </Card.Header>
                <Card.Body>
                  <p className="mb-3">
                    Comprehensive IT service management solution with automated ticket routing, 
                    SLA tracking, and powerful reporting capabilities.
                  </p>
                  
                  <h5 className="h6 mb-3 text-primary">Key Features</h5>
                  <ul className="small list-unstyled mb-4">
                    <li className="mb-2">✅ Automated ticket categorization and routing</li>
                    <li className="mb-2">✅ SLA monitoring and breach notifications</li>
                    <li className="mb-2">✅ Knowledge base integration</li>
                    <li className="mb-2">✅ Self-service portal for end users</li>
                    <li className="mb-2">✅ Mobile-responsive interface</li>
                    <li className="mb-2">✅ Customizable workflows</li>
                  </ul>

                  <Accordion>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>Use Cases</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Hardware and software support requests</li>
                          <li>Access and permission requests</li>
                          <li>Incident management and resolution</li>
                          <li>Change request tracking</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                      <Accordion.Header>Benefits</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Reduce response times by 40%</li>
                          <li>Improve IT staff productivity</li>
                          <li>Enhance end-user satisfaction</li>
                          <li>Gain visibility into IT performance</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>

                  <Button href="/contact" variant="primary" className="w-100 mt-3">
                    Request Demo
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Nitro Purchasing */}
            <Col xs={12} lg={4} className="mb-4 mb-lg-0">
              <Card className="trust-card h-100">
                <Card.Header className="text-white">
                  <h3 className="h4 mb-0 text-white">Nitro Purchasing</h3>
                </Card.Header>
                <Card.Body>
                  <p className="mb-3">
                    Streamlined procurement management with approval workflows, vendor oversight, 
                    and complete budget tracking throughout the purchasing cycle.
                  </p>
                  
                  <h5 className="h6 mb-3 text-primary">Key Features</h5>
                  <ul className="small list-unstyled mb-4">
                    <li className="mb-2">✅ Multi-level approval workflows</li>
                    <li className="mb-2">✅ Purchase request management</li>
                    <li className="mb-2">✅ Vendor and supplier portal</li>
                    <li className="mb-2">✅ Budget tracking and controls</li>
                    <li className="mb-2">✅ Integration with financial systems</li>
                    <li className="mb-2">✅ Audit-ready reporting</li>
                  </ul>

                  <Accordion>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>Use Cases</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Office supplies and equipment purchasing</li>
                          <li>Software and service procurements</li>
                          <li>Capital expenditure requests</li>
                          <li>Contract renewals and negotiations</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                      <Accordion.Header>Benefits</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Reduce procurement cycle time</li>
                          <li>Enforce spending controls</li>
                          <li>Improve vendor relationships</li>
                          <li>Ensure audit compliance</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>

                  <Button href="/contact" variant="primary" className="w-100 mt-3">
                    Request Demo
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Nitro HR Help Desk */}
            <Col xs={12} lg={4}>
              <Card className="trust-card h-100">
                <Card.Header className="text-white">
                  <h3 className="h4 mb-0 text-white">Nitro HR Help Desk</h3>
                </Card.Header>
                <Card.Body>
                  <p className="mb-3">
                    Employee support portal for HR inquiries, onboarding workflows, benefits 
                    administration, and comprehensive document management.
                  </p>
                  
                  <h5 className="h6 mb-3 text-primary">Key Features</h5>
                  <ul className="small list-unstyled mb-4">
                    <li className="mb-2">✅ Employee self-service portal</li>
                    <li className="mb-2">✅ Onboarding and offboarding workflows</li>
                    <li className="mb-2">✅ Leave and time-off management</li>
                    <li className="mb-2">✅ Benefits enrollment and tracking</li>
                    <li className="mb-2">✅ Document management system</li>
                    <li className="mb-2">✅ Private and secure communications</li>
                  </ul>

                  <Accordion>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>Use Cases</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>HR policy inquiries and responses</li>
                          <li>Payroll and benefit questions</li>
                          <li>New hire onboarding processes</li>
                          <li>Employee documentation and records</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                      <Accordion.Header>Benefits</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Reduce HR administrative burden</li>
                          <li>Improve employee experience</li>
                          <li>Ensure compliance and documentation</li>
                          <li>Centralize employee records</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>

                  <Button href="/contact" variant="primary" className="w-100 mt-3">
                    Request Demo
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
            <h2>Why Choose Our Pre-Built Applications?</h2>
            <p className="text-muted">Built on industry best practices and refined over 27 years</p>
          </div>

          <Row>
            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3">⚡</div>
                <h5 className="h5 mb-2">Rapid Deployment</h5>
                <p className="small text-muted">
                  Deploy in days, not months. Skip the months-long development cycle.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3">✅</div>
                <h5 className="h5 mb-2">Proven Results</h5>
                <p className="small text-muted">
                  Battle-tested across industries with proven ROI and user adoption.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3">🎯</div>
                <h5 className="h5 mb-2">Best Practices</h5>
                <p className="small text-muted">
                  Embedding industry best practices developed from hundreds of implementations.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3">🔧</div>
                <h5 className="h5 mb-2">Fully Customizable</h5>
                <p className="small text-muted">
                  Tailor applications to your specific processes and requirements.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-gray">
        <Container>
          <div className="section-title">
            <h2>Technical Foundation</h2>
            <p className="text-muted">All applications built on the Nitro Studio platform with enterprise architecture</p>
          </div>

          <Row>
            <Col xs={12} lg={8} className="mx-auto">
              <Card className="trust-card">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Platform Capabilities</h4>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col xs={12} md={6}>
                      <h5 className="h6 mb-3">Infrastructure</h5>
                      <ul className="small list-unstyled">
                        <li className="mb-2">✅ Azure cloud hosting</li>
                        <li className="mb-2">✅ 99.9% uptime SLA</li>
                        <li className="mb-2">✅ Automatic backups</li>
                        <li className="mb-2">✅ Disaster recovery</li>
                      </ul>
                    </Col>
                    <Col xs={12} md={6}>
                      <h5 className="h6 mb-3">Security</h5>
                      <ul className="small list-unstyled">
                        <li className="mb-2">✅ Role-based access control</li>
                        <li className="mb-2">✅ Data encryption</li>
                        <li className="mb-2">✅ Audit logging</li>
                        <li className="mb-2">✅ SOC 2 compliant</li>
                      </ul>
                    </Col>
                    <Col xs={12} md={6}>
                      <h5 className="h6 mb-3">Integration</h5>
                      <ul className="small list-unstyled">
                        <li className="mb-2">✅ Microsoft 365 integration</li>
                        <li className="mb-2">✅ REST API support</li>
                        <li className="mb-2">✅ Webhooks and notifications</li>
                        <li className="mb-2">✅ SSO support</li>
                      </ul>
                    </Col>
                    <Col xs={12} md={6}>
                      <h5 className="h6 mb-3">Support</h5>
                      <ul className="small list-unstyled">
                        <li className="mb-2">✅ 24/7 technical support</li>
                        <li className="mb-2">✅ Regular feature updates</li>
                        <li className="mb-2">✅ User documentation</li>
                        <li className="mb-2">✅ Training resources</li>
                      </ul>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="text-center mt-5">
            <Button href="/contact" variant="primary" size="lg">
              Schedule a Demo
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Applications;