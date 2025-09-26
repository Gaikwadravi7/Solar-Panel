import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './AboutBattery.css';

import inverter from '../../assets/Inverter.png';
import battery from '../../assets/Battery.png';
import AboutHeader from '../../Component/About/AboutHeader/AboutHeader';


import solarbackground from '../../assets/aboutKnowus.jpg';
import { FaCheck, FaChartLine, FaRecycle, FaGlobe } from "react-icons/fa";

const AboutBattery = () => {

  return (
    <>
    <AboutHeader title="Our Batteries & Inverter" breadcrumb="Our Batteries and Inverters" />
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <h2 className="battery-highlight-text mb-5">Suntek Batteries & Inverters</h2>
        </div>
        <div className="container">
  <div className="row align-items-center mb-2">
   
    <div className="col-12 col-md-6 order-1">
      <div className="aboutBatteryImg mb-2">
        <img className="img-fluid" src={battery} alt="Battery and Inverters" />
      </div>
    </div>
    
    <div className="col-12 col-md-6 order-2 battery-para">
      <h2 className="battery-highlight-text">Our Batteries</h2>
      <p>
        Our high-performance batteries are designed for efficiency, durability, and long life. They provide consistent power output and reliable backup for both residential and commercial use.
      </p>
      <p>
        Whether you're looking for backup power during outages or energy storage for solar systems, our batteries deliver optimal performance under all conditions.
      </p>
    </div>
  </div>

  <div className="row align-items-center mb-2">
 
    <div className="col-12 col-md-6 order-3 order-md-2">
      <div className="aboutBatteryImg mb-2">
        <img className="img-fluid" src={inverter} alt="Battery and Inverters" />
      </div>
    </div>
   
    <div className="col-12 col-md-6 order-4 order-md-1 battery-para">
      <h2 className="battery-highlight-text">Our Inverters</h2>
      <p>
        Our inverters feature state-of-the-art technology for seamless power conversion and maximum efficiency. They are designed for durability, ease of use, and compatibility with various energy sources, including solar systems.
      </p>
      <p>
        With advanced display technology and quick charging capabilities, our inverters ensure minimal downtime and maximum performance for all your energy needs.
      </p>
    </div>
  </div>
</div>

      </div>

      <div>
        <div className="col-md-12">
          <h2 className="battery-highlight-text">Why Choose Our Batteries & Inverters?</h2>
          <div className="container">
            <div className="row">


              <div className="col-md-6">
                <ul className="Battery-feature-list">
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> 3-Year Warranty on Inverters and Stabilizers
                  </li>
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> Pure Copper Transformer for Enhanced Performance
                  </li>
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> Capacities Ranging from 1 kVA to 100 kVA
                  </li>
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> Long Battery Life with Exceptional Backup
                  </li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="Battery-feature-list">
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> High-Quality Servo Stabilizers for Voltage Regulation
                  </li>
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> 60-Month Battery Warranty for Peace of Mind
                  </li>
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> Advanced Display Technology in Inverters
                  </li>
                  <li className="Battery-feature-item">
                    <FaCheck className="check-icon" /> Fast Charging for Minimal Downtime
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="container stats-container">
        <div className="row d-flex gap-4 justify-content-center">
          <div className="col-12 col-md-3 battery-stat-box">
            <FaChartLine className="battery-stat-icon" />
            <h3>98% Efficiency</h3>
            <p>Experience industry-leading energy conversion efficiency for maximum performance.</p>
          </div>
          <div className="col-12 col-md-3 battery-stat-box">
            <FaRecycle className="battery-stat-icon" />
            <h3>100% Recyclable</h3>
            <p>Our batteries and inverters are made from sustainable materials, ensuring eco-friendliness.</p>
          </div>
          <div className="col-12 col-md-3 battery-stat-box">
            <FaGlobe className="battery-stat-icon" />
            <h3>10,000+ Installations</h3>
            <p>Trusted by thousands of customers worldwide for reliable energy solutions.</p>
          </div>
        </div>
      </div>

    </div>
    </>
  );
};

export default AboutBattery;