import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Really Studio</h1>
          <p>Capture Your Best Moments with Professional Photography</p>
          <Link to="/booking" className="cta-button">Book Now</Link>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Really Studio?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📷</div>
            <h3>Professional Quality</h3>
            <p>State-of-the-art equipment and experienced photographers</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Creative Vision</h3>
            <p>Unique artistic approach to every photo session</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Quick Turnaround</h3>
            <p>Fast editing and delivery of your photos</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Affordable Rates</h3>
            <p>Competitive pricing for all types of sessions</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Book Your Session?</h2>
        <p>Contact us today to schedule your photography session</p>
        <div className="cta-buttons">
          <Link to="/booking" className="btn-primary">Book Now</Link>
          <Link to="/contact" className="btn-secondary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
