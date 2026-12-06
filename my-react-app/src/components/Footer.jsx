import { Link } from "react-router-dom";
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="/" className="footer-logo">HerPath</a>
          <p>Empowering women to discover opportunities, build skills, and shape their futures.</p>
        </div>

        <div className="footer-section">
            <h3>Links</h3>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
          </div>

        <div className="footer-section">
          <h3>Explore</h3>
          <a href="/opportunities">Opportunities</a>
          <a href="/mentorship">Mentorship</a>
          <a href="/resources">Learning Resources</a>
          <a href="/career-guidance">Career Guidance</a>
        </div>

        <div className="footer-section">
          <h3>About HerPath</h3>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms Of Use</a>
        </div>

        <div className="footer-section">
          <h3>Stay Connected</h3>
          <p>Follow our journey as we empower women through education and opportunity.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} HerPath.
          All rights reserved.
        </p>

        <p>Empowering women, one opportunity at a time.</p>
      </div>
    </footer>
  );
}

export default Footer;