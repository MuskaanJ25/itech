import React, { useState, useEffect } from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'

function Home() {
  const [features, setFeatures] = useState([])
  const [stats, setStats] = useState([])

  useEffect(() => {
    // Load static data initially
    setFeatures([
      {
        icon: '🚀',
        title: 'Fast Performance',
        description: 'Lightning-fast solutions that keep your business moving forward without delays.'
      },
      {
        icon: '🔒',
        title: 'Secure & Reliable',
        description: 'Enterprise-grade security with 99.9% uptime guarantee for your peace of mind.'
      },
      {
        icon: '💡',
        title: 'Smart Solutions',
        description: 'Intelligent automation and data-driven insights to power your decisions.'
      },
      {
        icon: '📱',
        title: 'Mobile First',
        description: 'Responsive designs that work flawlessly on any device, anywhere, anytime.'
      },
      {
        icon: '🔧',
        title: 'Easy Integration',
        description: 'Seamlessly integrate with your existing systems and workflows.'
      },
      {
        icon: '🎯',
        title: 'Goal Oriented',
        description: 'Results-focused approach that delivers measurable business outcomes.'
      }
    ])

    setStats([
      { label: 'Projects Completed', value: '500+' },
      { label: 'Happy Clients', value: '200+' },
      { label: 'Team Members', value: '50+' },
      { label: 'Years Experience', value: '10+' }
    ])

    // Optional: Fetch from API if available
    fetch('/api/features')
      .then(res => {
        if (res.ok) return res.json()
        throw new Error('API not available')
      })
      .then(data => {
        if (data && data.length > 0) {
          setFeatures(data)
        }
      })
      .catch(() => {
        // Use static data as fallback
        console.log('Using static features data')
      })

    fetch('/api/stats')
      .then(res => {
        if (res.ok) return res.json()
        throw new Error('API not available')
      })
      .then(data => {
        if (data && data.length > 0) {
          setStats(data)
        }
      })
      .catch(() => {
        console.log('Using static stats data')
      })
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero-section py-5 py-lg-7">
        <Container className="position-relative">
          <Row className="align-items-center">
            <Col xs={12} lg={8} className="text-center text-lg-start mb-4 mb-lg-0">
              <h1 className="animate-fade-in mb-3">
                Transform Your Business with ITech
              </h1>
              <p className="fs-5 mb-4 mb-lg-5 animate-fade-in">
                We deliver innovative technology solutions that drive growth, 
                efficiency, and success for modern businesses.
              </p>
              <div className="d-flex gap-3 justify-content-center justify-content-lg-start animate-fade-in">
                <Button href="#contact" size="lg" className="btn-primary">
                  Get Started
                </Button>
                <Button href="#features" variant="outline-light" size="lg">
                  Learn More
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section id="features" className="py-5 py-lg-7">
        <Container>
          <div className="section-header animate-fade-in">
            <h2>Why Choose Us</h2>
            <p>We combine expertise with innovation to deliver solutions that exceed expectations.</p>
          </div>
          <Row className="g-4">
            {features.map((feature, index) => (
              <Col key={index} xs={12} sm={6} lg={4}>
                <div className="card h-100 text-center">
                  <div className="card-body">
                    <div className="icon-box mx-auto">
                      {feature.icon}
                    </div>
                    <h3 className="h4 mb-3">{feature.title}</h3>
                    <p className="mb-0">{feature.description}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section id="about" className="py-5 py-lg-7 bg-light-alt">
        <Container>
          <div className="section-header animate-fade-in">
            <h2>Our Impact</h2>
            <p>Numbers that speak to our commitment and success.</p>
          </div>
          <Row className="g-4 g-lg-5 text-center">
            {stats.map((stat, index) => (
              <Col key={index} xs={6} md={3}>
                <div className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="stat-number">{stat.value}</div>
                  <p className="text-muted mb-0">{stat.label}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-5 py-lg-7 bg-primary text-white">
        <Container className="text-center">
          <Row className="justify-content-center">
            <Col xs={12} lg={8}>
              <h2 className="mb-3">Ready to Get Started?</h2>
              <p className="mb-4 mb-lg-5" style={{ color: 'rgba(255,255,255,0.9)' }}>
                Join hundreds of satisfied clients who have transformed their business 
                with our innovative technology solutions.
              </p>
              <Button size="lg" className="btn-accent">
                Contact Us Today
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Home