import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Donut Delight</h3>
            <p>Fresh donuts made daily with love and premium ingredients.</p>
          </div>
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Monday - Friday: 7am - 9pm</p>
            <p>Saturday - Sunday: 8am - 10pm</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>123 Sweet Street</p>
            <p>Phone: (555) 123-DONUT</p>
            <p>Email: hello@donutdelight.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Donut Delight. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;