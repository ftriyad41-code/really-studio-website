import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about">
      <div className="about-hero">
        <h1>About Really Studio</h1>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Really Studio was founded with a passion for capturing life's most precious moments.
            With over 10 years of experience in professional photography, we have built a reputation
            for delivering exceptional quality and creative excellence.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide world-class photography services that exceed our clients'
            expectations. We believe every moment is special and deserves to be captured beautifully.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👨‍🎨</div>
              <h3>John Doe</h3>
              <p>Lead Photographer</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍🎨</div>
              <h3>Jane Smith</h3>
              <p>Creative Director</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h3>Mike Johnson</h3>
              <p>Photo Editor</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why Choose Us?</h2>
          <ul className="why-list">
            <li>✓ 10+ years of professional experience</li>
            <li>✓ State-of-the-art photography equipment</li>
            <li>✓ Creative and innovative approach</li>
            <li>✓ Fast turnaround on edited photos</li>
            <li>✓ Competitive and transparent pricing</li>
            <li>✓ Excellent customer service</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default About;
