import ImageSecond from "../../Assets/cards/card2.jpg"

const Thirdsection = () => {
    return (
        <>
    <div className="container my-5 border-0 shadow-lg">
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
          <button className="btn btn-warning">Learn About Us</button>
        </div>
      </div>
      {/* <div className="col-md-12 mt-5">
        <h1 className="text-success text-center">Our Journy Towards Green Bharat</h1>
      </div> */}
      
 </div>
  
        </>
    );
}
export default Thirdsection;