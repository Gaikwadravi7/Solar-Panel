import React from 'react';

const MapComponent = () => {
  return (
    <div className="container-fluid">
      <iframe
        title="map"
        width="100%"
        height="450"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
       src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6070.765320461332!2d76.56544162147001!3d18.410998194533377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf83f3b0f81e69%3A0xbea444e4bac8ad8d!2z4KSV4KWL4KSa4KWN4KS44KS_4KSkIOCkleClieCksuClh-CknA!5e0!3m2!1shi!2sin!4v1739438705923!5m2!1shi!2sin"
      ></iframe>
    </div>
  );
};

export default MapComponent;