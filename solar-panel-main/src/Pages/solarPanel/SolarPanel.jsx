import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { motion } from 'framer-motion';
import './solar.css';
import solarImage from '../../assets/solar_panel.png';
import solarInstallation from '../../assets/solar_installation.jpg';
import solarBenefits from '../../assets/solar_benefits.jpg';
import solarbackground from '../../assets/aboutKnowus.jpg'
import { FaShieldAlt, FaSolarPanel, FaBolt, FaHandHoldingUsd, FaLeaf, FaChartLine, FaRecycle, FaGlobe, FaHeadset, FaTools, FaCogs, FaClipboardCheck, FaSun, FaHome } from "react-icons/fa";

const SolarPanel = () => {
  return (
    <div className="container-fluid p-0">
      <div className="hero-section">
      <div className="overlay"></div>
      <motion.div
        className="text-content text-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Power the Future with Solar Energy</h1>
        <p>Revolutionizing energy solutions with advanced solar technology. Save costs and protect the planet with sustainable power.</p>
        <motion.button
          className="cta-button"
          whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(255, 107, 107, 0.8)" }}
          whileTap={{ scale: 0.9 }}
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>


    <motion.section 
      className="solar-panel-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
    >
      <div className="container">
        <div className="row g-5 align-items-center  myflexer">
          <div className="col-md-12 d-flex justify-content-center">
            <motion.img 
              src={solarImage} 
              className="solar-image"
              alt="Solar Panels" 
              whileHover={{ scale: 1.05, rotate: 1, boxShadow: "0px 8px 20px rgba(0, 150, 136, 0.4)" }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <motion.div 
            className="col-md-12 glassmorphism-box"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          >
            <h2 className="highlight-text">Why Choose Our Solar Panels?</h2>
            <p className="intro-text">Harness the power of the sun with industry-leading technology, ensuring efficiency, durability, and maximum energy savings.</p>
            
            <ul className="feature-list">
              <motion.li className="feature-item" whileHover={{ scale: 1.05 }}>
                <FaShieldAlt color='#a9a000' className="icon" /> <strong>30-Year Guarantee:</strong> Unmatched durability and performance.
              </motion.li>
              <motion.li className="feature-item" whileHover={{ scale: 1.05 }}>
                <FaSolarPanel color='#a9a000' className="icon" /> <strong>4 Types of Panels:</strong> Poly-Crystalline, Mono-Crystalline, Half-cut, and Bifacial.
              </motion.li>
              <motion.li className="feature-item" whileHover={{ scale: 1.05 }}>
                <FaBolt color='#a9a000' className="icon" /> <strong>3 Types of Grids:</strong> Ongrid, Offgrid, and Hybrid systems tailored to your needs.
              </motion.li>
              <motion.li className="feature-item" whileHover={{ scale: 1.05 }}>
                <FaHandHoldingUsd color='#a9a000' className="icon" /> <strong>Government Subsidy:</strong> Take advantage of available incentives for green energy.
              </motion.li>
              <motion.li className="feature-item" whileHover={{ scale: 1.05 }}>
                <FaLeaf color='#a9a000' className="icon" /> <strong>Eco-Friendly Benefits:</strong> Reduce your carbon footprint and enjoy sustainable energy.
              </motion.li>
            </ul>
          </motion.div>
        </div>

        <div className="stats-container">
          <motion.div className="stat-box" whileHover={{ scale: 1.1 }}>
            <FaChartLine color='#a9a000' className="stat-icon" />
            <h3>98% Efficiency</h3>
            <p>Our panels deliver industry-leading energy efficiency.</p>
          </motion.div>
          <motion.div className="stat-box" whileHover={{ scale: 1.1 }}>
            <FaRecycle color='#a9a000' className="stat-icon" />
            <h3>100% Recyclable</h3>
            <p>Made with sustainable materials for zero waste.</p>
          </motion.div>
          <motion.div className="stat-box" whileHover={{ scale: 1.1 }}>
            <FaGlobe color='#a9a000' className="stat-icon" />
            <h3>10,000+ Installations</h3>
            <p>Trusted by thousands across the globe.</p>
          </motion.div>
        </div>
      </div>
    </motion.section>

    <motion.section 
      className="installation-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
    >
      <div className="container">
        <h2 className="section-title text-center">Our Installation Process</h2>
        <p className="section-subtitle text-center">A seamless, hassle-free experience from start to finish.</p>
        
        <div className="row g-5 align-items-center">
          <div className="col-md-12 d-flex justify-content-center " style={{width : "100vw"}}>
            <motion.img 
              src={solarInstallation} 
              className="installation-image"
              alt="Solar Installation" 
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <motion.div 
            className="col-md-12 glassmorphism-box"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          >
            <h3 className="highlight-text">Seamless & Efficient</h3>
            <p className="intro-text">Our expert team ensures a flawless solar panel installation with speed and accuracy.</p>
            
            <div className="step-list">
              <motion.div className="step-item" whileHover={{ scale: 1.05 }}>
                <FaClipboardCheck color='#a9a000'  className="icon" /> <strong>Step 1:</strong> Free Site Assessment
              </motion.div>
              <motion.div className="step-item" whileHover={{ scale: 1.05 }}>
                <FaCogs className="icon" color='#a9a000' /> <strong>Step 2:</strong> Customized System Design
              </motion.div>
              <motion.div className="step-item" whileHover={{ scale: 1.05 }}>
                <FaTools className="icon" color='#a9a000' /> <strong>Step 3:</strong> Quick & Safe Installation
              </motion.div>
              <motion.div className="step-item" whileHover={{ scale: 1.05 }}>
                <FaHeadset className="icon" color='#a9a000' /> <strong>Step 4:</strong> Post-Installation Support
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="cta-section text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <h2>Start Your Solar Journey Today!</h2>
          <p>Get in touch with our experts and take the first step towards clean energy.</p>
          <motion.button 
            className="cta-button"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            Get a Free Consultation
          </motion.button>
        </motion.div>
      </div>
    </motion.section>

      <section className="benefits-section">
      <div className="container">
        <h2 className="section-title text-center">Benefits of Solar Energy</h2>
        <p className="section-subtitle text-center">Power your home with clean, renewable energy and enjoy lifelong savings.</p>
        
        <div className="row g-5 align-items-center myflexer">
          <div className="col-md-12">
            <motion.img 
              src={solarBenefits} 
              className="benefits-image"
              alt="Solar Benefits" 
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <motion.div 
            className="col-md-12 glassmorphism-box"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          >
            <h3 className="highlight-text">Why Go Solar?</h3>
            <p className="intro-text">Solar energy isn’t just about cost savings—it’s about sustainability, independence, and a better future.</p>
            
            <div className="benefit-list">
              <motion.div className="benefit-item" whileHover={{ scale: 1.05 }}>
                <FaBolt color='#a9a000' className="icon" /> <strong>Lower Electricity Bills</strong> – Cut down your power expenses dramatically.
              </motion.div>
              <motion.div className="benefit-item" whileHover={{ scale: 1.05 }}>
                <FaHome color='#a9a000' className="icon" /> <strong>Increase Property Value</strong> – Homes with solar panels sell for more.
              </motion.div>
              <motion.div className="benefit-item" whileHover={{ scale: 1.05 }}>
                <FaTools color='#a9a000' className="icon" /> <strong>Low Maintenance</strong> – Minimal upkeep required.
              </motion.div>
              <motion.div className="benefit-item" whileHover={{ scale: 1.05 }}>
                <FaLeaf color='#a9a000'  className="icon" /> <strong>Eco-Friendly</strong> – Reduce your carbon footprint.
              </motion.div>
              <motion.div className="benefit-item" whileHover={{ scale: 1.05 }}>
                <FaSun color='#a9a000' className="icon" /> <strong>Energy Independence</strong> – Control your own energy production.
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="cta-section text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <h2>Ready to Go Solar?</h2>
          <p>Join thousands of satisfied customers making the switch to renewable energy. Get a free consultation today!</p>
          <motion.button 
            className="cta-button"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>
    </section>
    </div>
  );
};

export default SolarPanel;