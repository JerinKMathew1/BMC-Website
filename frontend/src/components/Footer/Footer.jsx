import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import footerImage from "../../assets/images/logos/finalelogo.png";
import "./Footer.css";

const Footer = () => {
  return (
   <footer className="footer">
  <div className="footer__content">
    {/* Left Section - Logo and Address */}
    <div className="footer__section">
      <div className="footer__brand">
        <img
          src={footerImage}
          alt="College Logo"
          className="footer__logo"
        />
        <div className="footer__info">
          <div className="footer__address">
            <p>Sasthamcotta || Kollam || Kerala</p>
            <p>India</p>
            <p className="footer__contact">
              <span>Phone: (0476) 2835579</span>
              <span>Email: bm2coe@gmail.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Middle Section - Quick Navigation */}
    <div className="footer__section">
      <h4 className="footer__title">Quick Links</h4>
      <div className="footer__nav">
        <div className="footer__nav-column">
          <a href="/about" className="footer__link">About Us</a>
          <a href="/academics" className="footer__link">Academics</a>
          <a href="/admissions" className="footer__link">Admissions</a>
          <a href="/research" className="footer__link">Research</a>
        </div>
        <div className="footer__nav-column">
          <a href="/campus-life" className="footer__link">Campus Life</a>
          <a href="/athletics" className="footer__link">Athletics</a>
          <a href="/library" className="footer__link">Library</a>
          <a href="/contact" className="footer__link">Contact Us</a>
        </div>
      </div>
    </div>

    {/* Right Section - Social Media and Quote */}
    <div className="footer__section">
      <h4 className="footer__title">Connect With Us</h4>
      <div className="footer__socials">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer__social-link"><Facebook size={24} /></a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__social-link"><Twitter size={24} /></a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__social-link"><Instagram size={24} /></a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__social-link"><Linkedin size={24} /></a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer__social-link"><Youtube size={24} /></a>
      </div>
      <div className="footer__quote">
        <p>"Empowering minds, shaping futures, building tomorrow's leaders through excellence in education and innovation."</p>
      </div>
    </div>
  </div>

  {/* Bottom Section */}
  <div className="footer__bottom">
    <div className="footer__bottom-content">
      <p>&copy; 2025 BMCE SASTHAMCOTTA. All rights reserved.</p>
      <p>
        Designed and Developed by{" "}
        <a
          href="https://tresvance.com"
          target="_blank"
          rel="noopener noreferrer"
          className="footer__powered"
        >
          TRESVANCE
        </a>
      </p>
    </div>
  </div>
</footer>

  );
};

export default Footer;
