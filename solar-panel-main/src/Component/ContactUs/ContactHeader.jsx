
import React from 'react';
import img from '../../assets/sunset.jpg';

const ContactHeader = () => {
  const background = {
    backgroundImage: `url(${img})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',
    padding: '20px',
    height: '65vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  }; 

  return (
    <section className='contact-page-header' style={background}>
      <h1 className="fw-bolder display-2 shadow-lg">Contact Us</h1>
    </section>
  );
};

export default ContactHeader;
