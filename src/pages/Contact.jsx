import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';

function Contact() {
  // General Contact Form
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    interestArea: '',
    message: ''
  });
  const [contactStatus, setContactStatus] = useState({ type: null, message: '' });
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);

  // Solution Inquiry Form
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    company: '',
    interestArea: '',
    hostingModel: '',
    industry: '',
    timeline: '',
    projectDescription: ''
  });
  const [inquiryStatus, setInquiryStatus] = useState({ type: null, message: '' });
  const [isInquirySubmitting, setIsInquirySubmitting] = useState(false);

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInquiryChange = (e) => {
    const { name, value } = e.target;
    setInquiryForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsContactSubmitting(true);
    setContactStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...contactForm,
          leadType: 'general'
        })
      });

      const data = await response.json();

      if (response.ok) {
        setContactStatus({
          type: 'success',
          message: data.message || 'Thank you for your interest! We will contact you shortly.'
        });
        setContactForm({
          name: '',
          email: '',
          company: '',
          interestArea: '',
          message: ''
        });
      } else {
        setContactStatus({
          type: 'danger',
          message: data.error || 'Failed to submit your request. Please try again.'
        });
      }
    } catch (error) {
      setContactStatus({
        type: 'danger',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsContactSubmitting(false);
    }
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setIsInquirySubmitting(true);
    setInquiryStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: inquiryForm.name,
          email: inquiryForm.email,
          company: inquiryForm.company,
          interestArea: inquiryForm.interestArea,
          message: inquiryForm.projectDescription,
          leadType: 'inquiry',
          hostingModel: inquiryForm.hostingModel,
          industry: inquiryForm.industry,
          timeline: inquiryForm.timeline
        })
      });

      const data = await response.json();

      if (response.ok) {
        setInquiryStatus({
          type: 'success',
          message: data.message || 'Thank you for your solution inquiry. Our team will review your requirements and contact you within 1-2 business days.'
        });
        setInquiryForm({
          name: '',
          email: '',
          company: '',
          interestArea: '',
          hostingModel: '',
          industry: '',
          timeline: '',
          projectDescription: ''
        });
      } else {
        setInquiryStatus({
          type: 'danger',
          message: data.error || 'Failed to submit your inquiry. Please try again.'
        });
      }
    } catch (error) {
      setInquiryStatus({
        type: 'danger',
        message: 'Network error. Please check your connection and try again.'
      });
    } finally {
      setIsInquirySubmitting(false);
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
              <Card className="trust-card h-100">
                <Card.Header className="bg-primary text-white">
                  <h4 className="h4 mb-0 text-white">Company Information</h4>
                </Card.Header>
                <Card.Body>
                  <div className="mb-4">
                    <h5 className="h6 text-primary mb-2 fw-bold">Location</h5>
                    <p className="small text-muted mb-0">
                      California, USA
                    </p>
                  </div>

                  <div className="mb-4">
                    <h5 className="h6 text-primary mb-2 fw-bold">Business Hours</h5>
                    <p className="small text-muted mb-0">
                      Monday - Friday: 9:00 AM - 5:00 PM PST
                    </p>
                  </div>

                  <div className="mb-4">
                    <h5 className="h6 text-primary mb-2 fw-bold">Experience</h5>
                    <p className="small text-muted mb-0">
                      27 Years of Excellence
                    </p>
                  </div>

                  <div>
                    <h5 className="h6 text-primary mb-2 fw-bold">Trusted By</h5>
                    <ul className="small text-muted mb-0 ps-3">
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
                <Card.Body className="p-4">
                  <Tabs
                    defaultActiveKey="general"
                    id="contact-tabs"
                    className="mb-4"
                  >
                    <Tab eventKey="general" title="General Contact">
                      {contactStatus.type && (
                        <Alert
                          variant={contactStatus.type}
                          dismissible
                          onClose={() => setContactStatus({ type: null, message: '' })}
                          className="mb-4"
                        >
                          {contactStatus.message}
                        </Alert>
                      )}

                      <Form onSubmit={handleContactSubmit} id="contact-form">
                        <Row>
                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="contact-name" className="fw-bold">
                              Full Name <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              id="contact-name"
                              type="text"
                              name="name"
                              value={contactForm.name}
                              onChange={handleContactChange}
                              placeholder="John Smith"
                              required
                              minLength={2}
                              maxLength={100}
                              aria-required="true"
                            />
                            <Form.Text className="text-muted">
                              Minimum 2 characters
                            </Form.Text>
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="contact-email" className="fw-bold">
                              Email Address <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              id="contact-email"
                              type="email"
                              name="email"
                              value={contactForm.email}
                              onChange={handleContactChange}
                              placeholder="john@company.com"
                              required
                              aria-required="true"
                            />
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="contact-company" className="fw-bold">
                              Company Name
                            </Form.Label>
                            <Form.Control
                              id="contact-company"
                              type="text"
                              name="company"
                              value={contactForm.company}
                              onChange={handleContactChange}
                              placeholder="Acme Corporation"
                              maxLength={200}
                            />
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="contact-interest" className="fw-bold">
                              Area of Interest
                            </Form.Label>
                            <Form.Select
                              id="contact-interest"
                              name="interestArea"
                              value={contactForm.interestArea}
                              onChange={handleContactChange}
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
                            <Form.Label htmlFor="contact-message" className="fw-bold">
                              Message
                            </Form.Label>
                            <Form.Control
                              id="contact-message"
                              as="textarea"
                              name="message"
                              value={contactForm.message}
                              onChange={handleContactChange}
                              rows={5}
                              placeholder="Tell us about your questions or requirements..."
                              maxLength={5000}
                            />
                            <Form.Text className="text-muted">
                              Maximum 5000 characters
                            </Form.Text>
                          </Col>

                          <Col xs={12}>
                            <Button
                              type="submit"
                              variant="primary"
                              size="lg"
                              disabled={isContactSubmitting}
                              className="w-100 fw-bold"
                            >
                              {isContactSubmitting ? 'Sending...' : 'Send Message'}
                            </Button>
                          </Col>
                        </Row>
                      </Form>
                    </Tab>

                    <Tab eventKey="inquiry" title="Solution Inquiry">
                      {inquiryStatus.type && (
                        <Alert
                          variant={inquiryStatus.type}
                          dismissible
                          onClose={() => setInquiryStatus({ type: null, message: '' })}
                          className="mb-4"
                        >
                          {inquiryStatus.message}
                        </Alert>
                      )}

                      <Form onSubmit={handleInquirySubmit}>
                        <p className="text-muted mb-4">
                          Fill out this form for specific solution quotes, hosting inquiries, or project assessments.
                          Our team will provide detailed information tailored to your requirements.
                        </p>

                        <Row>
                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="inquiry-name" className="fw-bold">
                              Full Name <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              id="inquiry-name"
                              type="text"
                              name="name"
                              value={inquiryForm.name}
                              onChange={handleInquiryChange}
                              placeholder="John Smith"
                              required
                              minLength={2}
                              maxLength={100}
                              aria-required="true"
                            />
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="inquiry-email" className="fw-bold">
                              Email Address <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              id="inquiry-email"
                              type="email"
                              name="email"
                              value={inquiryForm.email}
                              onChange={handleInquiryChange}
                              placeholder="john@company.com"
                              required
                              aria-required="true"
                            />
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="inquiry-company" className="fw-bold">
                              Company Name <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              id="inquiry-company"
                              type="text"
                              name="company"
                              value={inquiryForm.company}
                              onChange={handleInquiryChange}
                              placeholder="Acme Corporation"
                              required
                              maxLength={200}
                              aria-required="true"
                            />
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="inquiry-industry" className="fw-bold">
                              Industry <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Select
                              id="inquiry-industry"
                              name="industry"
                              value={inquiryForm.industry}
                              onChange={handleInquiryChange}
                              required
                              aria-required="true"
                            >
                              <option value="">Select your industry...</option>
                              <option value="Government">Government</option>
                              <option value="Finance">Financial Services</option>
                              <option value="Healthcare">Healthcare</option>
                              <option value="Military">Military & Defense</option>
                              <option value="Technology">Technology</option>
                              <option value="Manufacturing">Manufacturing</option>
                              <option value="Retail">Retail</option>
                              <option value="Education">Education</option>
                              <option value="Other">Other</option>
                            </Form.Select>
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="inquiry-interest" className="fw-bold">
                              Solution Interest <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Select
                              id="inquiry-interest"
                              name="interestArea"
                              value={inquiryForm.interestArea}
                              onChange={handleInquiryChange}
                              required
                              aria-required="true"
                            >
                              <option value="">Select solution...</option>
                              <option value="Nitro Studio">Nitro Studio Platform</option>
                              <option value="Hosting">Azure Hosting (Shared/Dedicated)</option>
                              <option value="Applications">Pre-Built Applications</option>
                              <option value="Migration">Migration Services</option>
                              <option value="Security">Security & Compliance</option>
                              <option value="Other">Other</option>
                            </Form.Select>
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="inquiry-hosting" className="fw-bold">
                              Hosting Model Preference
                            </Form.Label>
                            <Form.Select
                              id="inquiry-hosting"
                              name="hostingModel"
                              value={inquiryForm.hostingModel}
                              onChange={handleInquiryChange}
                            >
                              <option value="">Not sure yet</option>
                              <option value="Shared">Shared Azure Hosting</option>
                              <option value="Dedicated">Dedicated Azure Hosting</option>
                              <option value="Not sure">Need guidance</option>
                            </Form.Select>
                          </Col>

                          <Col xs={12} md={6} className="mb-3">
                            <Form.Label htmlFor="inquiry-timeline" className="fw-bold">
                              Project Timeline <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Select
                              id="inquiry-timeline"
                              name="timeline"
                              value={inquiryForm.timeline}
                              onChange={handleInquiryChange}
                              required
                              aria-required="true"
                            >
                              <option value="">Select timeline...</option>
                              <option value="Immediate">Immediate</option>
                              <option value="1-3 months">1-3 months</option>
                              <option value="3-6 months">3-6 months</option>
                              <option value="6+ months">6+ months</option>
                              <option value="Not sure">Not sure yet</option>
                            </Form.Select>
                          </Col>

                          <Col xs={12} className="mb-3">
                            <Form.Label htmlFor="inquiry-description" className="fw-bold">
                              Project Description
                            </Form.Label>
                            <Form.Control
                              id="inquiry-description"
                              as="textarea"
                              name="projectDescription"
                              value={inquiryForm.projectDescription}
                              onChange={handleInquiryChange}
                              rows={6}
                              placeholder="Describe your project, requirements, challenges, and any specific goals you want to achieve..."
                              required
                              maxLength={5000}
                              aria-required="true"
                            />
                            <Form.Text className="text-muted">
                              Please provide as much detail as possible. Maximum 5000 characters.
                            </Form.Text>
                          </Col>

                          <Col xs={12}>
                            <Button
                              type="submit"
                              variant="primary"
                              size="lg"
                              disabled={isInquirySubmitting}
                              className="w-100 fw-bold"
                            >
                              {isInquirySubmitting ? 'Submitting...' : 'Submit Inquiry'}
                            </Button>
                          </Col>
                        </Row>
                      </Form>
                    </Tab>
                  </Tabs>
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
            <Col xs={12} sm={6} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3 text-primary">Platform Demo</h5>
                  <p className="small text-muted">
                    Schedule a personalized demonstration of Nitro Studio or our pre-built applications
                    tailored to your use cases.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3 text-primary">Solution Consultation</h5>
                  <p className="small text-muted">
                    Discuss your business challenges and explore how our solutions can address your
                    specific requirements.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3 text-primary">Migration Assessment</h5>
                  <p className="small text-muted">
                    Get a comprehensive assessment of your current environment and a roadmap for
                    migration or modernization.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3 text-primary">Security Review</h5>
                  <p className="small text-muted">
                    Learn how our security framework and compliance certifications meet your
                    regulatory requirements.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3 text-primary">Pricing Information</h5>
                  <p className="small text-muted">
                    Request detailed pricing for hosting solutions, licensing, or custom development
                    for your organization.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} md={4} className="mb-4">
              <Card className="service-card h-100">
                <Card.Body>
                  <h5 className="h5 mb-3 text-primary">Partnership Opportunities</h5>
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
              <Button
                variant="warning"
                size="lg"
                className="fw-bold text-dark"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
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