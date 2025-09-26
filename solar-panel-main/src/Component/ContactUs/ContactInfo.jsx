import React from 'react';

const ContactForm = () => {
    const button_bg = { backgroundColor: "#4E945A" };

    return (
        <div className="col-12 col-md-7 mx-auto form-section">
            <h3 className="send_email">Send Us Email</h3>
            <h1 className='fw-bolder'>Feel free to ask</h1>
            
            {/* Centering Form Inputs */}
            <div className="d-flex flex-column align-items-center w-100">
                <input placeholder="Enter Name" className="input-box border-0 rounded" type="text" />
                <input placeholder="Enter Email" className="input-box border-0 rounded" type="email" />
                <input placeholder="Enter Subject" className="input-box border-0 rounded" type="text" />
                <input placeholder="Enter Phone" className="input-box border-0 rounded" type="text" />
                <textarea placeholder="Enter Message" className="textarea border-0 rounded" rows="5" />
                
                {/* Centering Buttons */}
                <div className="d-flex justify-content-center w-100">
                    <button className="send-messege-btn border-0 px-4 rounded text-light">Send Message</button>
                    <button className="Reset-btn border-0 px-3 rounded text-light" style={button_bg}>Reset</button>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;
