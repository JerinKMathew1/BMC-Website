// src/components/PlacementGallery.jsx
import React from 'react';
import './PlacementGallery.css'; // for optional CSS

const images = [
  '/posters/poster1.jpg',
    '/posters/poster5.jpg',
  '/posters/poster6.jpg',
    '/posters/poster7.jpg',
      '/posters/poster2.jpg',


  // Add more image paths here
];

const PlacementGallery = () => {
  return (
    <div className="placement-container">
      <div className="placement-inner">
        {/* Header */}
        <div className="placement-header">
          <h1 className="placement-title">Our Successful Placements</h1>
          <div className="placement-underline"></div>
        </div>

        {/* Gallery Grid */}
        <div className="placement-grid">
          {images.map((src, index) => (
            <div key={index} className="placement-card">
              <div className="placement-image-wrapper">
                <img
                  src={src}
                  alt={`Placement Poster ${index + 1}`}
                  className="placement-image"
           
                />
              </div>
              <div className="placement-overlay"></div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default PlacementGallery;
