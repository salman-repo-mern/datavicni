import React from 'react';
import './index.css'; 

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Footer Links */}
        <div className="footer-links">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
        </div>
        <hr className="footer-line" />
        <div className="footer-copyright">
          <p>&copy; {currentYear} DataVinci. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
