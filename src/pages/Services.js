import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      icon: '💒',
      title: 'Wedding Photography',
      description: 'Capture your special day with professional wedding photography',
      price: '$1,500 - $3,000'
    },
    {
      id: 2,
      icon: '👤',
      title: 'Portrait Sessions',
      description: 'Professional portrait photography for individuals and families',
      price: '$200 - $500'
    },
    {
      id: 3,
      icon: '👨‍👩‍👧',
      title: 'Family Photography',
      description: 'Beautiful family photos to cherish forever',
      price: '$300 - $600'
    },
    {
      id: 4,
      icon: '🎉',
      title: 'Event Photography',
      description: 'Professional coverage of corporate events and celebrations',
      price: '$800 - $2,000'
    },
    {
      id: 5,
      icon: '📦',
      title: 'Product Photography',
      description: 'High-quality product photos for e-commerce and marketing',
      price: '$400 - $1,000'
    },
    {
      id: 6,
      icon: '🏔️',
      title: 'Landscape Photography',
      description: 'Stunning landscape and nature photography',
      price: '$250 - $500'
    }
  ];

  return (
    <div className="services">
      <h1>Our Services</h1>
      <p className="services-intro">Professional Photography Services Tailored to Your Needs</p>
      
      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <div className="service-price">{service.price}</div>
            <button className="service-btn">Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
