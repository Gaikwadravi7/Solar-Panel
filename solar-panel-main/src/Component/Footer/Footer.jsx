import React from "react";
import { Link } from "react-router-dom";
import { FaPaperPlane } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from "react-icons/fa";
import './Footer.css'

const Footer = () => {
  return (
    <>
      <div className="footer-bg footer-container p-5 d-flex justify-content-center">
        <div className="container m-0">
          <div className="row">

            {/* Logo & Contact Section */}
            <div className="col-12 col-md-3">
              <div className="d-flex align-items-center">
                <h4 className="footer-title">SOLURIS</h4>
              </div>
              <p className="footer-text">012 Broklyn Street, 57<br />New York, USA</p>
              <Link className="footer-link" to="mailto:needhelp@domain.com">
                needhelp@domain.com
              </Link>
              <p className="footer-phone">999 333 0000</p>
            </div>

            {/* Service Section */}
            <div className="col-12 col-md-3">
              <h5 className="footer-heading">Service <span className="underline"></span></h5>
              <div className="footer-links">
                <Link className="footer-link" to="">Reliability & Punctuality</Link>
                <Link className="footer-link" to="">Trusted Franchise</Link>
                <Link className="footer-link" to="">Warehouses Storage</Link>
                <Link className="footer-link" to="">Real Time Tracking</Link>
                <Link className="footer-link" to="">Transparent Pricing</Link>
              </div>
            </div>

            {/* Projects Section */}
            <div className="col-12 col-md-3">
              <h5 className="footer-heading">
                Projects <span className="underline"></span>
              </h5>
              <div className="project-footer-links">
                <div className="d-flex flex-column">
                  <Link className="footer-link" to="">About</Link>
                  <Link className="footer-link" to="">Our History</Link>
                  <Link className="footer-link" to="">Blog Post</Link>
                  <Link className="footer-link" to="">Help Topics</Link>
                  <Link className="footer-link" to="">Terms Of Use</Link>
                </div>
                <div className="d-flex flex-column">
                  <Link className="footer-link" to="">New Projects</Link>
                  <Link className="footer-link" to="">Contact</Link>
                  <Link className="footer-link" to="">Press Release</Link>
                  <Link className="footer-link" to="">Privacy Policy</Link>
                </div>
              </div>
            </div>

            {/* Newsletter Section */}
            <div className="col-12 col-md-3">
              <h5 className="footer-heading">Newsletter <span className="underline"></span></h5>
              <p className="footer-text">Subscribe our newsletter to get our latest update & news</p>
              <div className="newsletter-box">
                <input type="email" placeholder="Email Address" className="newsletter-input" />
                <button className="newsletter-btn"><FaPaperPlane /></button>
              </div>
            </div>

          </div>
        </div>
        

      </div>
      <div className="footer-bottom">
       <div className="container p-md-2 m-md-2 footer-bottom-text">
       <p className="copyright-text mx-md-5">© Copyright reserved by kodesolution.com</p>
      <div className="social-icons">
        <a href="#" className="social-icon"><FaFacebookF /></a>
        <a href="#" className="social-icon"><FaTwitter /></a>
        <a href="#" className="social-icon"><FaPinterestP /></a>
        <a href="#" className="social-icon"><FaInstagram /></a>
      </div>
       </div>
    </div>

    </>
  );
};

export default Footer;
