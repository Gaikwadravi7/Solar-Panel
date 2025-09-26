import React from 'react'
import './KnowsUs.css';
import aboutusImg from '../../../assets/aboutKnowus_1.jpg';

import { FaCheck } from "react-icons/fa";
import aboutKnowus from '../../../assets/aboutKnowus.jpg';
import download from '../../../assets/download.png';
import 'bootstrap/dist/css/bootstrap.min.css';
const KnowsUs = () => {
    return (

        <>
            <div className="container knowsUs-container">
                <div className="row">
                    <div className="col-12 col-md-6 mt-5 pt-5">
                        <div className="aboutus-container">
                            {/* Dotted Pattern */}
                            <div className="aboutus-pattern">

                            </div>

                            {/* Background Image */}
                            <img
                                src={aboutusImg}
                                alt="Solar Engineer"
                                className="aboutus-bg"
                            />

                            {/* Overlapping Image */}
                            <div className="aboutus-overlay">
                                <img
                                    src={aboutKnowus}
                                    alt="Solar Worker"
                                    className="aboutus-overlay-img"
                                />
                            </div>

                            {/* Decorative Solar Icon */}
                            <div className="aboutus-icon">
                                <img
                                    src={download}
                                    alt="Solar Icon"
                                    className="aboutus-icon-img"
                                />
                            </div>
                        </div>

                    </div>
                    <div className="col-12 col-md-6 mt-3 mt-md-0 pt-3 pt-md-0 ">
                        <div className="about-right-text">
                            <p className="about-subheading">GET TO KNOW US</p>

                            {/* Main Heading */}
                            <h1 className="about-heading">
                                Providing Renewable <br /> Energy Solutions
                            </h1>

                            {/* Description */}
                            <p className="about-description">
                                Geothermal energy is a clean and reliable source of renewable energy that
                                uses heat from the earth’s core to generate electricity.
                            </p>

                            {/* Bullet Points */}
                            <ul className="about-bullet-list">
                                <li className="about-bullet-item">
                                    <span className="about-checkmark"><FaCheck /></span>
                                    <span className='about-para'> Solutions can help reduce the risk of oil spills</span>
                                </li>
                                <li className="about-bullet-item">
                                    <span className="about-checkmark"><FaCheck /></span>
                                    <span className='about-para'> Help reduce the impact of climate change</span>
                                </li>
                            </ul>

                            {/* Support Section */}
                            <div className="about-support">
                                <div className="about-support-content">
                                    <h3 className="about-support-title">24/7 Support</h3>
                                    <p className="about-support-text">
                                        24/7 support refers to customer service or <br /> technical assistance.
                                    </p>
                                    <div className="about-button">
                                    <button className="about-support-btn">EXPLORE NOW</button>
                                    </div>
                                </div>

                                {/* Right Side - Certification Box */}
                                <div className="about-certification-box">
                                    <div className="about-certification-icon">
                                    <FaCheck />
                                    </div>
                                    <p className="about-certification-text">We're Certified <br /> Solar Experts</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </>
    )
}



export default KnowsUs
