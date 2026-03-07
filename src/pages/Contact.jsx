import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    interestArea: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: data.message || 'Thank you for your interest! We will contact you shortly.'
        });
        setFormData({
          name: '',
          email: '',
          company: '',
          interestArea: '',
          message: ''
        });
      } else {
        setStatus({
          type: 'danger',
          message: data.error || 'Failed to submit your request. Please try again.'
        });
      }
    } catch (error) {
      setStatus({
        type: 'danger',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header className="page-header">
        <Container>
          <h1>Contact Us</h1>
          <p className="lead mb-0 text-white-50">Let's Discuss How We Can Help Your Organization</p>
        </Container>
      </header>

      <section className="section section-alt">
        <Container>
          <div className="section-title">
            <h2>Get in Touch</h2>
            <p className="text-muted">
              Have questions about Nitro Studio, hosting solutions, or our pre-built applications? 
              We're here to help you find the right solution for your organization.
            </p>
          </div>

          <Row>
            <Col xs={12} lg={4} className="mb-4 mb-lg-0">
              <Card className="trust-card">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Company Information</h4>
                </Card.Header>
                <Card.Body>
                  <div className="mb-4">
                    <h5 className="h6 text-primary mb-2">📍 Location</h5>
                    <p className="small text-muted mb-0">
                      California, USA
                    </p>
                  </div>
                  
                  <div className="mb-4">
                    <h5 className="h6 text-primary mb-2">⏰ Business Hours</h5>
                    <p className="small text-muted mb-0">
                      Monday - Friday: 9:00 AM - 5:00 PM PST
                    </p>
                  </div>

                  <div className="mb-4">
                    <h5 className="h6 text-primary mb-2">🏆 Experience</h5>
                    <p className="small text-muted mb-0">
                      27 Years of Excellence
                    </p>
                  </div>

                  <div>
                    <h5 className="h6 text-primary mb-2">✅ Trusted By</h5>
                    <ul className="small text-muted mb-0">
                      <li>US Government Departments</li>
                      <li>Financial Institutions</li>
                      <li>Military Organizations</li>
                      <li>Healthcare Providers</li>
                    </ul>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} lg={8}>
              <Card className="trust-card">
                <Card.Header className="text-white">
                  <h4 className="h4 mb-0 text-white">Send Us a Message</h4>
                </Card.Header>
                <Card.Body>
                  {status.type && (
                    <Alert variant={status.type} dismissible onClose={() => setStatus({ type: null, message: '' })}>
                      {status.message}
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col xs={12} md={6} className="mb-3">
                        <Form.Label htmlFor="name">Full Name <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                          id="name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          required
                        />
                      </Col>

                      <Col xs={12} md={6} className="mb-3">
                        <Form.Label htmlFor="email">Email Address <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          required
                        />
                      </Col>

                      <Col xs={12} md={6} className="mb-3">
                        <Form.Label htmlFor="company">Company Name</Form.Label>
                        <Form.Control
                          id="company"
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Acme Corporation"
                        />
                      </Col>

                      <Col xs={12} md={6} className="mb-3">
                        <Form.Label htmlFor="interestArea">Area of Interest</Form.Label>
                        <Form.Select
                          id="interestArea"
                          name="interestArea"
                          value={formData.interestArea}
                          onChange={handleChange}
                        >
                          <option value="">Select an option...</option>
                          <option value="Nitro Studio">Nitro Studio Platform</option>
                          <option value="Hosting">Azure Hosting Solutions</option>
                          <option value="Applications">Pre-Built Applications</option>
                          <option value="Migration">Migration Services</option>
                          <option value="Security">Security & Compliance</option>
                          <option value="Other">Other</option>
                        </Form.Select>
                      </Col>

                      <Col xs={12} className="mb-3">
                        <Form.Label htmlFor="message">Message</Form.Label>
                        <Form.Control
                          id="message"
                          as="textarea"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          placeholder="Tell us about your project, questions, or requirements..."
                        />
                      </Col>

                      <Col xs={12}>
                        <Button 
                          type="submit" 
                          variant="primary" 
                          size="lg"
                          disabled={isSubmitting}
                          className="w-100"
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </Button>
                      </Col>
                    </Row>
                  </Form>

                  <p className="small text-muted mt-3 mb-0 text-center">
                    We typically respond within 1-2 business days.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-title">
            <h2>How We Can Help</h2>
            <p className="text-muted">Common reasons organizations contact us</p>
          </div>

          <Row>
            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3">🚀 Platform Demo</h5>
                  <p className="small text-muted">
                    Schedule a personalized demonstration of Nitro Studio or our pre-built applications 
                    tailored to your use cases.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3">💡 Solution Consultation</h5>
                  <p className="small text-muted">
                    Discuss your business challenges and explore how our solutions can address your 
                    specific requirements.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3">🔄 Migration Assessment</h5>
                  <p className="small text-muted">
                    Get a comprehensive assessment of your current environment and a roadmap for 
                    migration or modernization.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3">🔒 Security Review</h5>
                  <p className="small text-muted">
                    Learn how our security framework and compliance certifications meet your 
                    regulatory requirements.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3">💰 Pricing Information</h5>
                  <p className="small text-muted">
                    Request detailed pricing for hosting solutions, licensing, or custom development 
                    for your organization.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3">🤝 Partnership Opportunities</h5>
                  <p className="small text-muted">
                    Explore partnership opportunities for reselling, integrating, or collaborating 
                    on joint solutions.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section trust-section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12} lg={8}>
              <h2 className="text-white mb-3">Ready to Get Started?</h2>
              <p className="text-white-50 mb-4">
                Join hundreds of organizations that trust iTech Minus Cyber Matrix for secure, 
                scalable, and compliant business solutions. Let's discuss how we can help you 
                achieve your digital transformation goals.
              </p>
              <Button href="#contact-form" variant="warning" size="lg" className="fw-bold">
                Contact Us Today
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Contact;