import React from 'react';
import './Gallery.css';

function Gallery() {
  const photos = [
    { id: 1, title: 'Wedding Day', category: 'Wedding', image: '📸' },
    { id: 2, title: 'Portrait Session', category: 'Portrait', image: '👤' },
    { id: 3, title: 'Family Time', category: 'Family', image: '👨‍👩‍👧' },
    { id: 4, title: 'Nature Shot', category: 'Nature', image: '🌿' },
    { id: 5, title: 'Event Coverage', category: 'Event', image: '🎉' },
    { id: 6, title: 'Product Photography', category: 'Product', image: '📦' },
    { id: 7, title: 'Travel Photography', category: 'Travel', image: '✈️' },
    { id: 8, title: 'Landscape', category: 'Landscape', image: '🏔️' },
    { id: 9, title: 'Urban Photography', category: 'Urban', image: '🏙️' },
  ];

  return (
    <div className="gallery">
      <h1>Our Gallery</h1>
      <p className="gallery-intro">Explore our collection of stunning photography work</p>
      
      <div className="gallery-grid">
        {photos.map(photo => (
          <div key={photo.id} className="gallery-item">
            <div className="gallery-image">{photo.image}</div>
            <div className="gallery-info">
              <h3>{photo.title}</h3>
              <p>{photo.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
