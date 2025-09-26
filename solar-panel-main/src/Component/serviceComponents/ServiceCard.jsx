import React from "react";
import "./servicecard.css";
import { PiSolarPanelFill } from "react-icons/pi";
import { GiWindmill, GiPaperWindmill } from "react-icons/gi";
import { IoMdSettings } from "react-icons/io";
import service1 from "../../assets/service1.jpg";
import service2 from "../../assets/service2.jpg";
import service3 from "../../assets/service3.jpg";
import service4 from "../../assets/service4.jpg";

const serviceData = [
  { title: "Hybrid Energy", image: service1, icon: <PiSolarPanelFill size={40}/>, color: "#78A85A" },
  { title: "Wind Turbines", image: service2, icon: <GiWindmill size={40}/>, color: "#78A85A" },
  { title: "Maintenance", image: service3, icon: <IoMdSettings size={40}/>, color: "#78A85A" },
  { title: "Wind Generators", image: service4, icon: <GiPaperWindmill size={40}/>, color: "#78A85A" },
];

const ServiceCard = () => {
  return (
    <div className="serviceCardSection">
      {serviceData.map((service, index) => (
        <div key={index} className="serviceCard">
          <img src={service.image} alt={service.title} />
          <div className="cardContent">
            <h2>{service.title}</h2>
            <p>Hybrid energy refers to the use of multiple sources of energy to meet our energy needs.</p>
          </div>
          <div className="iconBox" style={{ backgroundColor: service.color }}>
            {service.icon}
          <div className="readMore">READ MORE</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServiceCard;
