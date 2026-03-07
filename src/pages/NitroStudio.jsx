import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import ListGroup from 'react-bootstrap/ListGroup';
import { Link } from 'react-router-dom';

function NitroStudio() {
  return (
    <>
      <header className="page-header">
        <Container>
          <h1>Nitro Studio Platform</h1>
          <p className="lead mb-0 text-white-50">No-Code/Low-Code Business Application Platform for SharePoint</p>
        </Container>
      </header>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Build Applications Without Writing Code</h2>
            <p className="text-muted">Empower your business users to create applications while IT maintains governance and control</p>
          </div>

          <Row className="align-items-center mb-5">
            <Col xs={12} lg={6} className="mb-4 mb-lg-0">
              <Card className="border-0 shadow">
                <Card.Body className="p-4">
                  <h4 className="text-primary mb-3">What is Nitro Studio?</h4>
                  <p className="mb-3">
                    Nitro Studio is a powerful no-code/low-code platform that enables organizations to build
                    custom business applications on SharePoint without traditional programming.
                  </p>
                  <p>
                    Business analysts, power users, and citizen developers can drag and drop components to
                    create custom forms, workflows, and dashboards—all while IT retains full control over
                    governance, security, and data management.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} lg={6}>
              <Card className="trust-card">
                <Card.Header>Key Capabilities</Card.Header>
                <Card.Body>
                  <ListGroup variant="flush">
                    <ListGroup.Item>✅ Visual Application Builder</ListGroup.Item>
                    <ListGroup.Item>✅ Pre-Built Business Templates</ListGroup.Item>
                    <ListGroup.Item>✅ Custom Workflow Designer</ListGroup.Item>
                    <ListGroup.Item>✅ Real-Time Dashboards & Reporting</ListGroup.Item>
                    <ListGroup.Item>✅ Mobile-Responsive Applications</ListGroup.Item>
                    <ListGroup.Item>✅ Integration with Microsoft 365</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-title">
            <h2>SharePoint Support</h2>
            <p className="text-muted">Flexible deployment options to match your infrastructure strategy</p>
          </div>

          <Tabs defaultActiveKey="online" id="sharepoint-tabs" className="mb-4">
            <Tab eventKey="online" title="SharePoint Online">
              <Row>
                <Col xs={12} lg={6} className="mb-4 mb-lg-0">
                  <h4 className="h4 mb-3">Cloud-First Power</h4>
                  <p className="mb-3">
                    Leverage the full power of Microsoft's cloud infrastructure with SharePoint Online integration.
                  </p>
                  <ul className="list-unstyled">
                    <li className="mb-2">🚀 Automatic updates and latest features</li>
                    <li className="mb-2">🌍 Access from anywhere, any device</li>
                    <li className="mb-2">🔒 Microsoft's enterprise security infrastructure</li>
                    <li className="mb-2">📊 Built-in analytics and insights</li>
                    <li className="mb-2">♾️ Scalable to organizational needs</li>
                  </ul>
                </Col>
                <Col xs={12} lg={6}>
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">Ideal For</h5>
                      <p className="small mb-2">Organizations embracing cloud transformation</p>
                      <p className="small mb-2">Remote and distributed teams</p>
                      <p className="small mb-2">Businesses requiring rapid scalability</p>
                      <p className="small">Companies leveraging Microsoft 365 ecosystem</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Tab>
            <Tab eventKey="onprem" title="SharePoint On-Premises">
              <Row>
                <Col xs={12} lg={6} className="mb-4 mb-lg-0">
                  <h4 className="h4 mb-3">Full Control & Customization</h4>
                  <p className="mb-3">
                    Maintain complete control over your SharePoint environment with on-premises deployment.
                  </p>
                  <ul className="list-unstyled">
                    <li className="mb-2">🏢 Data remains within your infrastructure</li>
                    <li className="mb-2">⚙️ Full customization capabilities</li>
                    <li className="mb-2">📋 Complete compliance with data sovereignty</li>
                    <li className="mb-2">🔍 Deep integration with legacy systems</li>
                    <li className="mb-2">🎯 Custom upgrade schedules</li>
                  </ul>
                </Col>
                <Col xs={12} lg={6}>
                  <Card className="service-card">
                    <Card.Body>
                      <h5 className="h5 mb-3">Ideal For</h5>
                      <p className="small mb-2">Highly regulated industries</p>
                      <p className="small mb-2">Organizations with strict data residency requirements</p>
                      <p className="small mb-2">Complex integration landscapes</p>
                      <p className="small">Environments requiring custom configurations</p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Tab>
          </Tabs>
        </Container>
      </section>

      <section className="section section-gray">
        <Container>
          <div className="section-title">
            <h2>Governance & Control</h2>
            <p className="text-muted">Empower innovation while maintaining enterprise oversight</p>
          </div>

          <Row>
            <Col xs={12} md={4} className="mb-4">
              <Card className="trust-card h-100">
                <Card.Header className="bg-primary text-white">
                  User Management
                </Card.Header>
                <Card.Body>
                  <h5 className="h6 mb-3">Role-Based Access</h5>
                  <p className="small text-muted">
                    Define user roles and permissions at granular levels. Control who can build,
                    publish, and manage applications with IT-approved governance policies.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <Card className="trust-card h-100">
                <Card.Header className="bg-primary text-white">
                  Application Lifecycle
                </Card.Header>
                <Card.Body>
                  <h5 className="h6 mb-3">Controlled Deployment</h5>
                  <p className="small text-muted">
                    Implement approval workflows, staging environments, and controlled release
                    processes. Track all changes with comprehensive audit trails.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4} className="mb-4">
              <Card className="trust-card h-100">
                <Card.Header className="bg-primary text-white">
                  Data Governance
                </Card.Header>
                <Card.Body>
                  <h5 className="h6 mb-3">Security First</h5>
                  <p className="small text-muted">
                    Enforce data classification, retention policies, and compliance requirements.
                    All data stored within your SharePoint environment, maintaining security standards.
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
            <h2>Common Use Cases</h2>
            <p className="text-muted">See how organizations use Nitro Studio to solve business challenges</p>
          </div>

          <Row>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="service-card">
                <h5 className="h5 mb-3">HR & Employee Management</h5>
                <p className="small text-muted">
                  Employee onboarding, leave requests, performance reviews, and HR help desk workflows.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="service-card">
                <h5 className="h5 mb-3">IT Service Management</h5>
                <p className="small text-muted">
                  Help desk ticketing, asset management, software requests, and IT support workflows.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="service-card">
                <h5 className="h5 mb-3">Finance & Operations</h5>
                <p className="small text-muted">
                  Expense reporting, purchase approvals, budget tracking, and financial workflows.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="service-card">
                <h5 className="h5 mb-3">Project Management</h5>
                <p className="small text-muted">
                  Project proposals, resource requests, status reports, and collaboration workspaces.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="service-card">
                <h5 className="h5 mb-3">Compliance & Auditing</h5>
                <p className="small text-muted">
                  Compliance checklists, audit trails, document approvals, and regulatory reporting.
                </p>
              </div>
            </Col>
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="service-card">
                <h5 className="h5 mb-3">Custom Business Processes</h5>
                <p className="small text-muted">
                  Any department-specific workflow: quality assurance, safety reporting, customer feedback, and more.
                </p>
              </div>
            </Col>
          </Row>

          <div className="text-center mt-5">
            <Button as={Link} to="/contact" variant="primary" size="lg">
              Request a Demo
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

export default NitroStudio;