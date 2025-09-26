import React, { useState } from "react";
import "./service.css";
import { IoIosArrowForward } from "react-icons/io";
import serviceImage from "../../assets/serviceImage.jpg";
import { FaMinus, FaPhoneAlt, FaPlus } from "react-icons/fa";
import { FaFilePdf } from "react-icons/fa";
import person1 from '../../assets/person1.jpg'

import backround from '../../assets/aboutBack.png'
import { Link } from 'react-router-dom'
import { RiArrowDropDownLine } from "react-icons/ri";
import person2 from '../../assets/person2.jpg'

const ServiceDetails = () => {
  const [selectedService, setSelectedService] = useState("Green Energy");
  const [activeIndex, setActiveIndex] = useState(null);
  const services = [
    "Wind Turbines",
    "Wind Generators",
    "Clean Energy",
    "Renewable Energy",
    "Green Resources",
    "Green Energy",
  ];
  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const faqs = [
    {
      question: "Is my technology allowed on tech?",
      answer:
      "There are many variations of passages the majority have suffered alteration in some form, by injected humour, or randomised words.",
    },
    {
      question: "How to soft launch your business?",
      answer: "Soft launching allows you to test your business with a limited audience before a full-scale launch.",
    },
    {
      question: "How to turn visitors into contributors?",
      answer: "Engaging content and interactive features can encourage visitors to become active contributors.",
    },
    {
      question: "How can I find my solutions?",
      answer: "Use structured approaches like problem-solving frameworks and expert consultations.",
    },
  ];
  return (
    <>
        <div className='servicepage'>
       <img src={backround} alt="" />
       <div className="serviceContent">
          <h1>Services Details</h1>
          <div className="navgatetohome">
          <Link to='/'>Home</Link>
          <RiArrowDropDownLine color='white' size={30} />
          <p className="pt-3">Services Details</p>
          </div>
       </div>
      </div>
      {/* Services Section */}
      <div className="mainWrapper">
        {/* Services Section */}
        <div className="serviceContainer">
          <div className="serviceDetailsSection">
            <div className="serviceList">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`serviceItem ${selectedService === service ? "active" : ""}`}
                  onClick={() => setSelectedService(service)}
                >
                  <span>{service}</span>
                  <IoIosArrowForward className="arrowIcon" />
                </div>
              ))}
            </div>

            <div className="serviceImage">
              <img src={serviceImage} alt="Service" />
            </div>
          </div>
        </div>

        <div className="contentWrapper">
          <div className="mycontent">
          <div className="contactCard">
            <h2>Contact with us for any advice</h2>
            <div className="phoneIcon"><FaPhoneAlt color="black" /></div>
            <p>Need help? Talk to an expert</p>
            <h3>+892 (123) 112 - 9999</h3>
          </div>
            <button className="downloadBtn"><FaFilePdf size={30} /> Download Pdf File</button>
          </div>
          <div className="infoSection">
            <h2>Service Overview</h2>
            <p>
              Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the ndustry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged Lorem ipsum dolor sit amet consec tetur adipis icing elit
              When an unknown printer took a galley of type and scrambled it to make a type specimen book...
            </p>

            <h2 style={{paddingTop :" 2vw"}}>Service Center</h2>
            <p>
              Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia
              quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>

            <div className="serviceImages">
              <div className="mycontainerimage">
              <img src={person1} alt="Wind Turbine" />
              <p>Lorem ipsum dolor sit amet consec adipis elit Dolor repellat pariatur temporibus doloribus hic conse quatur copy typing refreshing</p>
              </div>
              <div className="mycontainerimage">
              <img src={person2} alt="Renewable Energy" />
              <p>Lorem ipsum dolor sit amet consec adipis elit Dolor repellat pariatur temporibus doloribus hic conse quatur copy typing refreshing</p>
              </div>
            </div>
          </div>
        </div>
        <div className="faq-wrapper">

        <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <p className="faq-description">
        Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia.
      </p>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <button
              className={`faq-question ${activeIndex === index ? "active" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              {activeIndex === index ? <FaMinus className="icon" /> : <FaPlus className="icon" />}
            </button>
            {activeIndex === index && <p className="faq-answer">{faq.answer}</p>}
          </div>
        ))}
      </div>
    </div>


              </div>

      </div>
    </>
  );
};

export default ServiceDetails;