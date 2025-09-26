import React from 'react';
import './AboutPage';
import AboutHeader from '../../Component/About/AboutHeader/AboutHeader';
import KnowsUs from '../../Component/About/KnowUs/KnowsUs';
import Service from '../../Component/About/Services/Service';
import LatestProject from '../../Component/About/LatestProject/LatestProject';



const AboutPage = () => {
  return (
    <>
      <AboutHeader title="About Us" breadcrumb="About us" />
     
        <KnowsUs />
        <Service/>
        <LatestProject/>
     
            
            
    </>
  );
};

export default AboutPage;
