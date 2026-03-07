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
                    <li className="mb-2">Automated ticket categorization and routing</li>
                    <li className="mb-2">SLA monitoring and breach notifications</li>
                    <li className="mb-2">Knowledge base integration</li>
                    <li className="mb-2">Self-service portal for end users</li>
                    <li className="mb-2">Mobile-responsive interface</li>
                    <li className="mb-2">Customizable workflows</li>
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
                    Streamline procurement workflows with multi-level approval chains,
                    vendor management, budget tracking, and financial integrations.
                  </p>

                  <h5 className="h6 mb-3 text-primary">Key Features</h5>
                  <ul className="small list-unstyled mb-4">
                    <li className="mb-2">Multi-level approval workflows</li>
                    <li className="mb-2">Purchase request management</li>
                    <li className="mb-2">Vendor and supplier portal</li>
                    <li className="mb-2">Budget tracking and controls</li>
                    <li className="mb-2">Integration with financial systems</li>
                    <li className="mb-2">Audit-ready reporting</li>
                  </ul>

                  <Accordion>
                    <Accordion.Item eventKey="2">
                      <Accordion.Header>Use Cases</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Office supplies procurement</li>
                          <li>Equipment purchases</li>
                          <li>Service provider contracts</li>
                          <li>Software license management</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="3">
                      <Accordion.Header>Benefits</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Reduce procurement cycle time</li>
                          <li>Improve budget visibility</li>
                          <li>Enhance vendor relationships</li>
                          <li>Ensure compliance with policies</li>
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
                    Employee self-service portal for HR inquiries, onboarding workflows,
                    leave management, and secure document handling.
                  </p>

                  <h5 className="h6 mb-3 text-primary">Key Features</h5>
                  <ul className="small list-unstyled mb-4">
                    <li className="mb-2">Employee self-service portal</li>
                    <li className="mb-2">Onboarding and offboarding workflows</li>
                    <li className="mb-2">Leave and time-off management</li>
                    <li className="mb-2">Benefits enrollment and tracking</li>
                    <li className="mb-2">Document management system</li>
                    <li className="mb-2">Private and secure communications</li>
                  </ul>

                  <Accordion>
                    <Accordion.Item eventKey="4">
                      <Accordion.Header>Use Cases</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Employee onboarding processes</li>
                          <li>Leave and attendance tracking</li>
                          <li>Benefits administration</li>
                          <li>HR policy inquiries</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="5">
                      <Accordion.Header>Benefits</Accordion.Header>
                      <Accordion.Body>
                        <ul className="small mb-0">
                          <li>Reduce HR administrative burden</li>
                          <li>Improve employee experience</li>
                          <li>Ensure data privacy compliance</li>
                          <li>Streamline HR operations</li>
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
            <p className="text-muted">Built on battle-tested Nitro Studio platform with enterprise features</p>
          </div>

          <Row>
            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8.5 2.687c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Rapid Deployment</h5>
                <p className="small text-muted">
                  Get up and running in days, not months, with pre-configured templates and workflows.
                </p>
              </div>
            </Col>

            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M2.5 13.5A.5.5 0 0 1 3 13h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zM13.991 3l.024.001a1.46 1.46 0 0 1 .538.143.757.757 0 0 1 .302.254c.067.1.145.277.145.602v5.991l-.001.024a1.464 1.464 0 0 1-.143.538.758.758 0 0 1-.254.302c-.1.067-.277.145-.602.145H2.009l-.024-.001a1.464 1.464 0 0 1-.538-.143.757.757 0 0 1-.302-.254C1.078 10.502 1 10.325 1 10V4.009l.001-.024a1.46 1.46 0 0 1 .143-.538.758.758 0 0 1 .254-.302c.1-.067.277-.145.602-.145h10zm-10.45 2.25l-.003.009a1.32 1.32 0 0 0-.024.086l-.001.007h.007l.003-.009a1.32 1.32 0 0 1 .024-.086l.001-.007H3.54zm9.879 9.879l-.009.003a1.32 1.32 0 0 0-.086.024l-.007.001v-.007l.009-.003a1.32 1.32 0 0 1 .086-.024l.007-.001v.007zm0-9.879l-.009-.003a1.32 1.32 0 0 0-.086-.024l-.007-.001v.007l.009.003a1.32 1.32 0 0 1 .086.024l.007.001V3.54z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Fully Customizable</h5>
                <p className="small text-muted">
                  Adapt applications to your unique business processes with drag-and-drop customization.
                </p>
              </div>
            </Col>

            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 4.552a6.548 6.548 0 1 0 0 13.096A6.548 6.548 0 0 0 8 4.552zM5.304 7.333a2.25 2.25 0 0 1 3.868 0l.003.005.035.055a4.006 4.006 0 0 1 2.282 3.607 4 4 0 1 1-8 0 4.006 4.006 0 0 1 2.282-3.607l.036-.055.003-.005z"/>
                    <path d="M8 0a1 1 0 0 1 1 1v2h2a1 1 0 0 1 0 2H9v2a1 1 0 0 1-2 0V5H5a1 1 0 0 1 0-2h2V1a1 1 0 0 1 1-1z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Proven Results</h5>
                <p className="small text-muted">
                  Battle-tested by hundreds of organizations over 27 years with measurable outcomes.
                </p>
              </div>
            </Col>

            <Col xs={12} md={6} lg={3} className="mb-4">
              <div className="text-center">
                <div className="display-4 mb-3 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41zm-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9z"/>
                    <path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5.002 5.002 0 0 0 8 3zM3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9H3.1z"/>
                  </svg>
                </div>
                <h5 className="h5 mb-2">Ongoing Support</h5>
                <p className="small text-muted">
                  Continuous updates and professional support to keep your applications running smoothly.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Enterprise Features Included</h2>
            <p className="text-muted">Everything you need for production deployment</p>
          </div>

          <Row>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h5 className="h5 text-primary mb-3">Hosting & Reliability</h5>
                  <ul className="small list-unstyled mb-0">
                    <li className="mb-2">Azure cloud hosting</li>
                    <li className="mb-2">99.9% uptime SLA</li>
                    <li className="mb-2">Automatic backups</li>
                    <li className="mb-2">Disaster recovery</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={6} lg={4} className="mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h5 className="h5 text-primary mb-3">Security & Compliance</h5>
                  <ul className="small list-unstyled mb-0">
                    <li className="mb-2">Role-based access control</li>
                    <li className="mb-2">Data encryption</li>
                    <li className="mb-2">Audit logging</li>
                    <li className="mb-2">SOC 2 compliant</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={6} lg={4} className="mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h5 className="h5 text-primary mb-3">Integration & Support</h5>
                  <ul className="small list-unstyled mb-0">
                    <li className="mb-2">Microsoft 365 integration</li>
                    <li className="mb-2">REST API support</li>
                    <li className="mb-2">Webhooks and notifications</li>
                    <li className="mb-2">SSO support</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12} lg={8}>
              <h2 className="mb-3">Need Custom Application Development?</h2>
              <p className="text-muted mb-4">
                Beyond our pre-built solutions, we can develop custom applications tailored to your
                specific business requirements using Nitro Studio platform.
              </p>
              <Button href="/contact" variant="primary" size="lg">
                Discuss Custom Development
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Applications;