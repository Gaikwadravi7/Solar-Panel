import React from 'react';

const ContactForm = () => {

    const button_bg={
        backgroundColor:"#4E945A"
    }
  return (
    <div className="col-12 col-md-7 mx-auto  form-section">
      <h3 className=" send_email ">Send Us Email</h3>
      <h1 className='fw-bolder'>Feel free to ask</h1>
      
      <input placeholder="Enter Name" className="m-2 col-12 col-md-6  border-0 input-box rounded " type="text" />
      <input placeholder="Enter Email" className="m-2 col-12 col-md-6 bg-muted border-0 input-box rounded" type="text" />
      <input placeholder="Enter Subject" className="m-2 col-12 col-md-6 bg-muted border-0 input-box rounded" type="text" />
      <input placeholder="Enter Phone" className="m-2 col-12 col-md-6 bg-muted border-0 input-box rounded" type="text" />
      <textarea placeholder="Enter Message" className="m-2 rounded  border-0 textarea" rows="5" />
      <button className="m-2 py-2 send-messege-btn border-0 px-4 rounded text-light" >Send Message</button>
      <button className="m-2 py-2 Reset-btn  border-0 px-3 rounded text-light"style={button_bg}>Reset</button>
      </div>
    
  );
};

export default ContactForm;