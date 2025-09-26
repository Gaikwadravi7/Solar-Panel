import React from "react";
import Card1 from "../../Assets/cards/card1.jpg"
import Card2 from "../../Assets/cards/card2.jpg"
import Card3 from "../../Assets/cards/card3.jpg"
import Card4 from "../../Assets/cards/Batteries.jpg"
import { Link } from "react-router-dom";
const Cards = () => {
  return (
    <div className="container my-5">
      <div className="row g-4">
        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card shadow-lg border-0">
            <img
              src={Card1}
              className="card-img-top rounded-top"
              alt="Card 1"
            />
            <div className="card-body ">
              <h5 className="card-title fw-bold  text-center">SunTeck Solar Panel</h5>
              <p className="card-text text-muted text-justify">
                This is an attractive description for the first card with sleek styling and shadow effects.
                A stunning description to capture the reader's attention with a minimalistic design.
                A stunning description to capture the reader's attention with a minimalistic design.
                A stunning description to capture the reader's attention with a minimalistic design.

              </p>
              <Link to='/Solar-Panel'>
              <button className="btn btn-primary btn-sm">Explore More</button>
              </Link>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card shadow-lg border-0">
            <img
              src={Card2}
              className="card-img-top rounded-top"
              alt="Card 2"
            />
            <div className="card-body ">
              <h5 className="card-title fw-bold text-center ">SunTeck Batteries and Inverter </h5>
              <p className="card-text text-muted text-justify">
                A stunning description to capture the reader's attention with a minimalistic design.
                A stunning description to capture the reader's attention with a minimalistic design.
                A stunning description to capture the reader's attention with a minimalistic design.
                A stunning description to capture the reader's attention with a minimalistic design.

              </p>
              <Link to='/About-battery'>
              <button className="btn btn-primary btn-sm">Explore More</button>
              </Link>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card shadow-lg border-0">
            <img
              src={Card3}
              className="card-img-top rounded-top"
              alt="Card 3"
            />
            <div className="card-body ">
              <h5 className="card-title fw-bold text-center">Our Water Heater</h5>
              <p className="card-text text-muted text-justify">
                Another engaging description to create an inviting look with smooth hover effects.
                A stunning description to capture the reader's attention with a minimalistic design.
                A stunning description to capture the reader's attention with a minimalistic design.
                A stunning description to capture the reader's attention with a minimalistic design.

              </p>
              <Link to='/Suntek'>
              <button className="btn btn-primary btn-sm text-center">Explore More</button>
              </Link>
            </div>
          </div>
        </div>
        {/* <div className="col-md-3">
          <div className="card shadow-lg border-0">
            <img
              src={Card4}
              className="card-img-top rounded-top"
              alt="Card 4"
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">Beautiful Card 4</h5>
              <p className="card-text text-muted">
                Another engaging description to create an inviting look with smooth hover effects.
                A stunning description to capture the reader's attention with a minimalistic design.
              

              

              </p>
              <button className="btn btn-primary btn-sm">Learn More</button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Cards;
