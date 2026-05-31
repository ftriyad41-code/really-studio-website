import React, { useState } from 'react';
import './Booking.css';

function Booking() {
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    location: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    'Wedding Photography',
    'Portrait Sessions',
    'Family Photography',
    'Event Photography',
    'Product Photography',
    'Landscape Photography'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', bookingData);
    setSubmitted(true);
    setBookingData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      location: '',
      notes: ''
    });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="booking">
      <h1>Book Your Session</h1>
      <p className="booking-intro">Schedule your photography session with Really Studio</p>

      <div className="booking-container">
        <form className="booking-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="success-message">✓ Booking request submitted! We'll contact you soon.</div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={bookingData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={bookingData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={bookingData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service Type *</label>
              <select
                id="service"
                name="service"
                value={bookingData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                {services.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Preferred Date *</label>
              <input
                type="date"
                id="date"
                name="date"
                value={bookingData.date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="time">Preferred Time *</label>
              <input
                type="time"
                id="time"
                name="time"
                value={bookingData.time}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location">Session Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="Where would you like the session?"
              value={bookingData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Additional Notes</label>
            <textarea
              id="notes"
              name="notes"
              rows="4"
              placeholder="Tell us about your vision..."
              value={bookingData.notes}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">Submit Booking Request</button>
        </form>
      </div>
    </div>
  );
}

export default Booking;
