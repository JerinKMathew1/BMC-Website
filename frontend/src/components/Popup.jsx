import React, { useState } from 'react';
import './Popup.css'; // Import external CSS

const Popup = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="popup">
      <div className="popup-content">
        <button
          onClick={() => setVisible(false)}
          aria-label="Close"
          className="popup-close"
        >
          &times;
        </button>

        <a href="#">
          <img src="popup/finalelogo.png" alt="Logo" className="popup-logo" />
        </a>

        <a href="#">
          <img src="popup/adm1.jpg" alt="Poster" className="popup-poster" />
        </a>

        <div className="popup-button-container">
          <button type="button" className="popup-button">
            Apply For Admission
          </button>
        </div>
      </div>
    </div>
  );
};

export default Popup;
