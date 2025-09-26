import React from 'react'
import './ServicesPage.css'
import backround from '../../assets/aboutBack.png'
import { Link } from 'react-router-dom'
import { RiArrowDropDownLine } from "react-icons/ri";
import ServiceCard from '../../Component/serviceComponents/ServiceCard';

const ServicesPage = () => {
  return (
    <>
      <div className='servicepage'>
       <img src={backround} alt="" />
       <div className="serviceContent">
          <h1>Services</h1>
          <div className="navgatetohome">
          <Link to='/'>Home</Link>
          <RiArrowDropDownLine color='white' size={30} />
          <p className='pt-3'>Services</p>
          </div>
       </div>
      </div>
      <ServiceCard />
    </>
  )
}

export default ServicesPage

