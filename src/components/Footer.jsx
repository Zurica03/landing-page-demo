import React from 'react';

const footerLinks = {
  product: ['Features', 'Pricing', 'Security', 'Roadmap'],
  company: ['About', 'Blog', 'Careers', 'Press'],
  resources: ['Documentation', 'API Reference', 'Community', 'Support']
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon"></div>
              <span className="logo-text">Velocity</span>
            </div>
            <p className="footer-tagline">Ship faster, work smarter</p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Product</h4>
              {footerLinks.product.map((link, index) => (
                <a key={index} href="#">{link}</a>
              ))}
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              {footerLinks.company.map((link, index) => (
                <a key={index} href="#">{link}</a>
              ))}
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              {footerLinks.resources.map((link, index) => (
                <a key={index} href="#">{link}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Velocity. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}