import React from "react"
import ImageSecond from "../../../src/assets/slider/solar-img2.jpg";
import Cards from "./Cards";
import Thirdsection from "./Thirdsection";
import Slider from "../../Slider";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
    <Slider />
      <div className="container my-5  border-0 shadow-lg">
        <div className="row align-items-center mb-4">
          {/* Image Block */}
          <div className="col-md-6">
            <img
              src={ImageSecond}
              alt="Placeholder"
              className="img-fluid rounded"
            />
          </div>
          {/* Content Block */}
          <div className="col-md-6 mt-5 mb-5">
            <h1>Build on trust, Powered by Innovation</h1>
            <h2 className="text-warning mb-4">
              Suntek Energy made it Simple
            </h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
              odio. Praesent libero. Sed cursus ante dapibus diam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
              odio. Praesent libero. Sed cursus ante dapibus diam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
              odio. Praesent libero. Sed cursus ante dapibus diam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
              odio. Praesent libero. Sed cursus ante dapibus diam.
            </p>
           <Link to='/About'>
         <button className="btn btn-warning">Learn About Us</button>  
         </Link> 
          </div>
        </div>
        <div className="col-md-12 mt-5">
          <h1 className="text-success text-center">Our Journy Towards Green Bharat</h1>
        </div>
        <Cards />
        <Thirdsection />

      </div>

    </>
  );
}
export default Home