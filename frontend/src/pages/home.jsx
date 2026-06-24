import React from 'react'
import './Home.css'

function Home({ navigateTo }) {
  const services = [
    { 
      icon: '💻', 
      title: 'Web Development', 
      description: 'Modern, responsive websites built with the latest technologies and frameworks.'
    },
    { 
      icon: '🎨', 
      title: 'UI/UX Design', 
      description: 'Beautiful, intuitive interfaces that users love and engage with.'
    },
    { 
      icon: '📈', 
      title: 'Digital Marketing', 
      description: 'SEO, social media, and content strategy to grow your online presence.'
    },
    { 
      icon: '🚀', 
      title: 'Brand Identity', 
      description: 'Create a memorable brand that stands out and connects with your audience.'
    }
  ]

  const stats = [
    { number: '150+', label: 'Projects Delivered' },
    { number: '50+', label: 'Happy Clients' },
    { number: '4.9', label: 'Client Rating' },
    { number: '5+', label: 'Years Experience' }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">🚀 Award-Winning Agency</div>
          <h1>We Build <span className="highlight">Digital</span> Experiences That <span className="highlight">Drive</span> Growth</h1>
          <p>Transform your business with our creative agency. We design and develop stunning websites that deliver real results.</p>
          <div className="hero-buttons">
            <button className="cta-button" onClick={() => navigateTo('contact')}>
              Start Your Project
            </button>
            <button className="btn-secondary" onClick={() => navigateTo('projects')}>
              View Our Work →
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div className="stat-card" key={index}>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">We deliver exceptional digital solutions</p>
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Build Something Amazing?</h2>
            <p>Let's create your dream website together</p>
            <button className="cta-button" onClick={() => navigateTo('contact')}>
              Get Started Today
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home