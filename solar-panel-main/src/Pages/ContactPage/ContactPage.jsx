import React from 'react';
import Navbar from '../../Component/Navbar/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../ContactPage/ContactPage.css';
import HeroSection from '../../Component/ContactUs/ContactHeader';
import ContactForm from '../../Component/ContactUs/ContactForm';
import ContactInfo from '../../Component/ContactUs/ContactInfo';
import MapComponent from '../../Component/ContactUs/MapComponent';

const ContactPage = () => {
  return (
    <>
      

      <HeroSection />

      <section className="container-fluid my-5">
        <div className="container d-flex">
          <div className="row ">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      <MapComponent />
    </>
  );
};

export default ContactPage