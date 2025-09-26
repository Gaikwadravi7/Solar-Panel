import React from 'react'
import './AboutHeader.css'
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
const AboutHeader = ({title, breadcrumb }) => {

  const navigate = useNavigate();
  const handleRedirect = ()=>{
    navigate('/')
  }
  return (
    <>
      <div className="about-page">
      <div className="aboutText">
        <h1>{title}</h1>
         <div className="about-icon">
         <p><span onClick={handleRedirect}>Home</span> <IoIosArrowBack /> {breadcrumb}</p>
         </div>
      </div>
    </div>
    </>
  )
}

export default AboutHeader
