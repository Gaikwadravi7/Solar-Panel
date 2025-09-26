import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Video1 from "./assets/slider/slidervideo1.mp4";
import Video2 from "./assets/slider/slidervideo2.mp4";
import Video3 from "./assets/slider/slidervideo3.mp4";

const Slider = () => {
  return (
    <div>
      <div
        id="carouselExample"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="2000" 
      >
        <div className="carousel-inner mt-1">
          <div className="carousel-item active">
            <video
              src={Video1}
              className="d-block w-100"
              style={{ height: "500px", objectFit: "cover" }}
              autoPlay
              muted
              loop
            />
            <div 
              className="carousel-caption d-md-block text-center" 
              style={{ 
                position: "absolute", 
                top: "50%", 
                left: "50%", 
                transform: "translate(-50%, -50%)",
                width: "100%", 
                padding: "20px",
                borderRadius: "10px"
              }}
            >
              <h2>Solar Energy Revolution</h2>
              <p>Power your home with clean, renewable solar energy.</p>
              <a href="/About" className="btn btn-primary">Learn More</a>
            </div>
          </div>

          <div className="carousel-item">
            <video
              src={Video2}
              className="d-block w-100"
              style={{ height: "500px", objectFit: "cover" }}
              autoPlay
              muted
              loop
            />
            <div 
              className="carousel-caption d-md-block text-center" 
              style={{ 
                position: "absolute", 
                top: "50%", 
                left: "50%", 
                transform: "translate(-50%, -50%)",
                width: "100%", 
                padding: "20px",
                borderRadius: "10px"
              }}
            >
              <h2>Save Money, Save Earth</h2>
              <p>Reduce your electricity bills while protecting the planet.</p>
              {/* <a href="/get-started" className="btn btn-success">Get Started</a> */}
              <a href="/About" className="btn btn-primary">Learn More</a>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <video
              src={Video3}
              className="d-block w-100"
              style={{ height: "500px", objectFit: "cover" }}
              autoPlay
              muted
              loop
            />
            <div 
              className="carousel-caption d-md-block text-center" 
              style={{ 
                position: "absolute", 
                top: "50%", 
                left: "50%", 
                transform: "translate(-50%, -50%)",
                width: "100%", 
                padding: "20px",
                borderRadius: "10px"
              }}
            >
              <h2>Join the Future of Energy</h2>
              <p>Make the switch to solar and embrace sustainability.</p>
              {/* <a href="/contact" className="btn btn-warning">Contact Us</a> */}
              <a href="/About" className="btn btn-primary">Learn More</a>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
};

export default Slider;
