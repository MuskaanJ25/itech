import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Accordion from 'react-bootstrap/Accordion';
import ListGroup from 'react-bootstrap/ListGroup';

function Migration() {
  return (
    <>
      <header className="page-header">
        <Container>
          <h1>Migration & Modernization Services</h1>
          <p className="lead mb-0 text-white-50">Smooth Transitions to Modern Platforms with Minimal Disruption</p>
        </Container>
      </header>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Expert Guidance for Your Migration Journey</h2>
            <p className="text-muted">
              Leverage our 27 years of experience to modernize your technology infrastructure
            </p>
          </div>

          <Row className="align-items-center mb-5">
            <Col xs={12} lg={6} className="mb-4 mb-lg-0">
              <Card className="trust-card">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Why Trust Us with Your Migration?</h4>
                </Card.Header>
                <Card.Body>
                  <p className="mb-3">
                    Migrating critical business systems is complex and carries risk. Our proven 
                    methodologies and experienced team ensure your transition is seamless.
                  </p>
                  <ListGroup variant="flush">
                    <ListGroup.Item>🎯 <strong>Proven Track Record:</strong> Successfully migrated hundreds of systems</ListGroup.Item>
                    <ListGroup.Item>📋 <strong>Structured Approach:</strong> Phased migration with clear milestones</ListGroup.Item>
                    <ListGroup.Item>🛡️ <strong>Risk Mitigation:</strong> Comprehensive testing and rollback procedures</ListGroup.Item>
                    <ListGroup.Item>👥 <strong>Change Management:</strong> User training and adoption support</ListGroup.Item>
                    <ListGroup.Item>📊 <strong>Post-Migration Support:</strong> Ongoing optimization and assistance</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} lg={6}>
              <div className="text-center">
                <h3 className="h4 mb-4">Our Migration Philosophy</h3>
                <div className="d-flex flex-column gap-3">
                  <Card className="border-0 bg-light">
                    <Card.Body className="p-3">
                      <strong>1. Assess</strong>
                      <p className="small text-muted mb-0">Comprehensive analysis of current systems and requirements</p>
                    </Card.Body>
                  </Card>
                  <Card className="border-0 bg-light">
                    <Card.Body className="p-3">
                      <strong>2. Plan</strong>
                      <p className="small text-muted mb-0">Detailed migration strategy with risk mitigation</p>
                    </Card.Body>
                  </Card>
                  <Card className="border-0 bg-light">
                    <Card.Body className="p-3">
                      <strong>3. Execute</strong>
                      <p className="small text-muted mb-0">Carefully managed migration with minimal downtime</p>
                    </Card.Body>
                  </Card>
                  <Card className="border-0 bg-light">
                    <Card.Body className="p-3">
                      <strong>4. Optimize</strong>
                      <p className="small text-muted mb-0">Post-migration tuning and continuous improvement</p>
                    </Card.Body>
                  </Card>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-title">
            <h2>SharePoint Migration Services</h2>
            <p className="text-muted">Upgrade and modernize your SharePoint environment</p>
          </div>

          <Row>
            <Col xs={12} lg={6} className="mb-4 mb-lg-0">
              <Card className="service-card h-100">
                <Card.Body>
                  <h4 className="h4 mb-3">SharePoint On-Premises to Online</h4>
                  <p className="small text-muted mb-3">
                    Migrate your on-premises SharePoint deployment to SharePoint Online in Microsoft 365.
                  </p>
                  <h5 className="h6 mb-3">What We Migrate</h5>
                  <ul className="small list-unstyled mb-3">
                    <li className="mb-2">📄 Sites, libraries, and lists</li>
                    <li className="mb-2">👥 User permissions and groups</li>
                    <li className="mb-2">🔗 Workflows and forms</li>
                    <li className="mb-2">📄 Content types and metadata</li>
                    <li className="mb-2">🔍 Search configuration</li>
                  </ul>
                  <Button href="/contact" variant="primary" size="sm">
                    Start Migration Assessment
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} lg={6}>
              <Card className="service-card h-100">
                <Card.Body>
                  <h4 className="h4 mb-3">SharePoint Version Upgrades</h4>
                  <p className="small text-muted mb-3">
                    Upgrade from older SharePoint versions to the latest on-premises release.
                  </p>
                  <h5 className="h6 mb-3">Upgrade Services</h5>
                  <ul className="small list-unstyled mb-3">
                    <li className="mb-2">⬆️ Database attach upgrades</li>
                    <li className="mb-2">🔄 Content migration and validation</li>
                    <li className="mb-2">🧪 Compatibility testing</li>
                    <li className="mb-2">📋 Custom solution upgrades</li>
                    <li className="mb-2">🎯 Feature mapping and transition</li>
                  </ul>
                  <Button href="/contact" variant="primary" size="sm">
                    Plan Your Upgrade
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Accordion className="mt-4">
            <Accordion.Item eventKey="0">
              <Accordion.Header>Migration Challenges We Solve</Accordion.Header>
              <Accordion.Body>
                <Row>
                  <Col xs={12} md={6} className="mb-3">
                    <h6 className="h6 mb-2">Data Integrity</h6>
                    <p className="small text-muted">
                      Ensuring all data, metadata, and relationships are preserved during migration.
                    </p>
                  </Col>
                  <Col xs={12} md={6} className="mb-3">
                    <h6 className="h6 mb-2">Permission Preservation</h6>
                    <p className="small text-muted">
                      Maintaining complex permission structures without security gaps.
                    </p>
                  </Col>
                  <Col xs={12} md={6} className="mb-3">
                    <h6 className="h6 mb-2">Custom Solutions</h6>
                    <p className="small text-muted">
                      Migrating or recreating custom workflows, forms, and solutions.
                    </p>
                  </Col>
                  <Col xs={12} md={6} className="mb-3">
                    <h6 className="h6 mb-2">Business Continuity</h6>
                    <p className="small text-muted">
                      Minimizing downtime and ensuring users can work during transition.
                    </p>
                  </Col>
                </Row>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>

      <section className="section section-gray">
        <Container>
          <div className="section-title">
            <h2>Azure Modernization</h2>
            <p className="text-muted">Transform legacy applications into modern, cloud-native solutions</p>
          </div>

          <Row>
            <Col xs={12} lg={8} className="mx-auto">
              <Card className="trust-card mb-4">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Modernization Approach</h4>
                </Card.Header>
                <Card.Body>
                  <p className="mb-4">
                    We help organizations leverage Azure services to build scalable, secure, and 
                    cost-effective cloud applications that drive digital transformation.
                  </p>
                  <Row>
                    <Col xs={12} md={6} className="mb-4">
                      <h5 className="h6 mb-3">Replatform</h5>
                      <p className="small text-muted mb-2">
                        Move applications to Azure with minimal changes, optimizing for cloud 
                        infrastructure and services.
                      </p>
                      <ul className="small list-unstyled">
                        <li>✓ Containerization with Docker</li>
                        <li>✓ App Service migration</li>
                        <li>✓ Database migration</li>
                      </ul>
                    </Col>
                    <Col xs={12} md={6} className="mb-4">
                      <h5 className="h6 mb-3">Refactor</h5>
                      <p className="small text-muted mb-2">
                        Re-architect applications to leverage cloud-native capabilities for 
                        maximum benefit.
                      </p>
                      <ul className="small list-unstyled">
                        <li>✓ Microservices architecture</li>
                        <li>✓ Serverless functions</li>
                        <li>✓ Azure PaaS services</li>
                      </ul>
                    </Col>
                    <Col xs={12} md={6}>
                      <h5 className="h6 mb-3">Modernize Data</h5>
                      <p className="small text-muted mb-2">
                        Modernize data platforms for better analytics, scalability, and performance.
                      </p>
                      <ul className="small list-unstyled">
                        <li>✓ SQL Database migration</li>
                        <li>✓ Data warehouse modernization</li>
                        <li>✓ Analytics implementation</li>
                      </ul>
                    </Col>
                    <Col xs={12} md={6}>
                      <h5 className="h6 mb-3">Integrate</h5>
                      <p className="small text-muted mb-2">
                        Connect applications and data sources for seamless business processes.
                      </p>
                      <ul className="small list-unstyled">
                        <li>✓ API integration</li>
                        <li>✓ Event-driven architecture</li>
                        <li>✓ Hybrid cloud connectivity</li>
                      </ul>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              <Row>
                <Col xs={12} md={6} className="mb-3">
                  <div className="service-card">
                    <h5 className="h5 mb-2">Benefits of Azure</h5>
                    <ul className="small list-unstyled mb-0">
                      <li className="mb-2">💰 Cost optimization</li>
                      <li className="mb-2">📈 Scalability on demand</li>
                      <li className="mb-2">🌍 Global reach</li>
                      <li className="mb-2">🔒 Enterprise security</li>
                      <li className="mb-2">🚀 Innovation capabilities</li>
                    </ul>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="service-card">
                    <h5 className="h5 mb-2">Our Expertise</h5>
                    <ul className="small list-unstyled mb-0">
                      <li className="mb-2">✓ Certified Azure professionals</li>
                      <li className="mb-2">✓ Proven migration frameworks</li>
                      <li className="mb-2">✓ Industry best practices</li>
                      <li className="mb-2">✓ Continuous support</li>
                      <li className="mb-2">✓ Training and knowledge transfer</li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Migration Process</h2>
            <p className="text-muted">A structured approach to ensure successful migration outcomes</p>
          </div>

          <Row>
            <Col xs={12} md={3} className="mb-4">
              <Card className="trust-card text-center">
                <Card.Body>
                  <div className="display-4 mb-3">1️⃣</div>
                  <h5 className="h5 mb-2">Discovery</h5>
                  <p className="small text-muted mb-0">
                    Comprehensive assessment of current infrastructure, applications, and requirements.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={3} className="mb-4">
              <Card className="trust-card text-center">
                <Card.Body>
                  <div className="display-4 mb-3">2️⃣</div>
                  <h5 className="h5 mb-2">Planning</h5>
                  <p className="small text-muted mb-0">
                    Detailed migration plan with timelines, resource requirements, and risk assessment.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={3} className="mb-4">
              <Card className="trust-card text-center">
                <Card.Body>
                  <div className="display-4 mb-3">3️⃣</div>
                  <h5 className="h5 mb-2">Execution</h5>
                  <p className="small text-muted mb-0">
                    Carefully managed migration with testing, validation, and rollback readiness.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={3} className="mb-4">
              <Card className="trust-card text-center">
                <Card.Body>
                  <div className="display-4 mb-3">4️⃣</div>
                  <h5 className="h5 mb-2">Optimization</h5>
                  <p className="small text-muted mb-0">
                    Post-migration tuning, training, and continuous improvement to maximize value.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="text-center mt-5">
            <Card className="border-0 shadow inline-block" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <Card.Body className="p-4">
                <h4 className="h5 mb-3">Ready to Modernize?</h4>
                <p className="small text-muted mb-3">
                  Schedule a free migration assessment to understand your options and create a roadmap.
                </p>
                <Button href="/contact" variant="primary" size="lg">
                  Request Migration Assessment
                </Button>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Migration;