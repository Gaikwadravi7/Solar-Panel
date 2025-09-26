import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useAnimation, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import './Service.css';
import aboutusImg from '../../../assets/aboutKnowus_1.jpg';
import { MdOutlineWindPower } from "react-icons/md";
import { MdArrowForwardIos } from "react-icons/md";
import { FaCheck } from "react-icons/fa";
const Service = () => {
    const projectTarget = 90;
    const clientTarget = 50;

    const projects = useMotionValue(0);
    const clients = useMotionValue(0);

    const animatedProjects = useTransform(projects, (latest) => Math.round(latest));
    const animatedClients = useTransform(clients, (latest) => Math.round(latest));

    const [projectCount, setProjectCount] = useState(0);
    const [clientCount, setClientCount] = useState(0);

    const ref = useRef(null);
    const isInView = useInView(ref, { once: true }); 

    useEffect(() => {
        if (isInView) {
            const projectAnimation = animate(projects, projectTarget, {
                duration: 2,
                ease: "easeOut",
                onUpdate: (latest) => setProjectCount(Math.round(latest))
            });

            const clientAnimation = animate(clients, clientTarget, {
                duration: 2,
                ease: "easeOut",
                onUpdate: (latest) => setClientCount(Math.round(latest))
            });

            return () => {
                projectAnimation.stop();
                clientAnimation.stop();
            };
        }
    }, [isInView]);
    const services = [
        {
            icon: <MdOutlineWindPower />,
            image: aboutusImg,
            text: "01 Service",
            title: "Wind Turbines",
            description: "Hybrid energy refers to the use of multiple sources ..",
            arrow: <MdArrowForwardIos />
        },
        {
            icon: <MdOutlineWindPower />,
            image: aboutusImg,
            text: "01 Service",
            title: "Wind Turbines",
            description: "Hybrid energy refers to the use of multiple sources ..",
            arrow: <MdArrowForwardIos />
        },
        {
            icon: <MdOutlineWindPower />,
            image: aboutusImg,
            text: "01 Service",
            title: "Wind Turbines",
            description: "Hybrid energy refers to the use of multiple sources ..",
            arrow: <MdArrowForwardIos />
        },
        {
            icon: <MdOutlineWindPower />,
            image: aboutusImg,
            text: "01 Service",
            title: "Wind Turbines",
            description: "Hybrid energy refers to the use of multiple sources ..",
            arrow: <MdArrowForwardIos />
        },
    ];
    const features = [
        {
            icon:  <FaCheck size={20} /> ,
            
            title: "Best energy solution",
            description:
                "The best energy solution depends on several factors, including your specific needs, location, budget, and environmental considerations.",
        },
        {
            icon:  <FaCheck size={20} /> ,
            title: "24/7 Technical Support",
            description:
                "At Sustainable Energy Services, we understand the importance of reliable and uninterrupted access to technical support when it comes to sustainable energy systems.",
        },
    ];
    return (
        <>
          
            <div className="services-sustainable-container">
                <div className="service-top">
                    <div className="service-top-section pt-5 ">
                        <h4 className="services-subtitle">SPECIALIST IN THE ENERGY SERVICE</h4>
                        <h2 className="services-title mb-5">Sustainable Energy Services</h2>
                    </div>
                    <div className='container-fluide d-flex justify-content-center service-container'>
                        <div className="row">
                            <div className="col-12 col-md-3">
                                <div className="service-card-d">
                                    {services.map((item, index) => (
                                        <motion.div 
                                            key={index} 
                                            className="service-box"
                                            whileHover={{ y: -20 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="service-icon">
                                                {item.icon}
                                            </div>
                                            <div className="service-text">{item.text}</div>
                                            <div className="service-title">{item.title}</div>
                                            <div className="service-desc">{item.description}</div>
                                            <div className="service-arrow">
                                                <div className="service-right-arrow">{item.arrow}</div>
                                            </div>
                                            <img className='service-image' src={item.image} alt="" />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container service-container">
                    <div className="service-dark-section">
                        <div className="row">
                            <div className="col-12 col-md-6">
                                <div className="dark-upper-section">
                                    <p className='service-dark-para'>WHY CHOOSE US</p>
                                    <h1 className='service-dark-heading'>We are Building a <br /> Sustainable Future</h1>
                                </div>
                                <div className="service-bottom-section">
                                    <div>
                                        {features.map((feature, index) => (
                                            <div key={index} className="dark-service-features">
                                                <div className="dark-service-icon">
                                                    {feature.icon}
                                                </div>
                                                <div className="dark-section-text">
                                                    <h1>{feature.title}</h1>
                                                    <p>{feature.description}</p>
                                                </div>
                                                <hr className='bg-danger' />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-6">
                                <div className="contact-card">
                                    <p className="contact-heading">
                                        We believe in a future where renewable energy sources play a vital role in reducing carbon emissions and creating a sustainable planet
                                    </p>
                                    <form>
                                        <input type="text" className="form-input" placeholder="Your Name" />
                                        <input type="email" className="form-input" placeholder="Your Email" />
                                        <input type="text" className="form-input" placeholder="Your Subject" />
                                        <textarea className="form-input textarea" placeholder="Your Message"></textarea>
                                        <button type="submit" className="contact-btn">Submit Request</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
            <div className="container service-container  stats-section" ref={ref}>
                    <motion.div 
                        className="progress-circle"
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    >
                        <svg viewBox="0 0 100 100" className="circle-svg">
                            <circle className="bg-circle" cx="50" cy="50" r="45" />
                            <motion.circle
                                className="progress-bar"
                                cx="50"
                                cy="50"
                                r="45"
                                strokeDasharray="283"
                                strokeDashoffset={`calc(283 - (283 * ${projectCount}) / 100)`}
                                transition={{ duration: 1.5, ease: "easeInOut" }}
                            />
                        </svg>
                        <motion.span className="circle-text">{projectCount}</motion.span>
                        <p className='text-dark'>Projects Completed</p>
                    </motion.div>

                    <motion.div 
                        className="progress-circle"
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    >
                        <svg viewBox="0 0 100 100" className="circle-svg">
                            <circle className="bg-circle" cx="50" cy="50" r="45" />
                            <motion.circle
                                className="progress-bar"
                                cx="50"
                                cy="50"
                                r="45"
                                strokeDasharray="283"
                                strokeDashoffset={`calc(283 - (283 * ${clientCount}) / 100)`}
                                transition={{ duration: 1.5, ease: "easeInOut" }}
                            />
                        </svg>
                        <motion.span className="circle-text">{clientCount}</motion.span>
                        <p className='text-dark'>Clients Satisfied</p>
                    </motion.div>
                </div>
            
        </>
    );
};

export default Service;