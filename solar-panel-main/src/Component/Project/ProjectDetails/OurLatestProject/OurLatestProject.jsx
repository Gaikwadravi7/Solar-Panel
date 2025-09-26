// import React from "react";
// import "./OurLatestProject.css";
// const LatestProject = () => {
//   const projects = [
//     { image: "/assets/soalar-pic-01.jpg" },
//     { image: "/assets/soalar-pic-02.jpg" },
//     { image: "/assets/soalar-pic-03.jpg" },
//     { image: "/assets/soalar-pic-04.jpg" },
//   ];

//   return (
//     <>
//       <div className="container Latest-project">
//         <div className="about-Latest-project">
//           <p className="latest-project-subheading">Latest Project</p>
//           <h2 className="latest-project-heading">Our Latest Projects</h2>
//         </div>
//         <div className="row">
//           <div className="col-md-3">
//             <div className="Latest-project-box">
//               {projects.map((item, index) => (
//                 <div key={index} className="project-item">
//                   <img className="about-latest-image" src={item.image} alt="" />
//                   <div className="about-latest-text">
//                     <p className="about-latest-para">SOLOAR ENERGY</p>
//                     <h4 className="about-latest-header">
//                       Maximizing Solar ROI
//                     </h4>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <button className="latest-btn">View More</button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default LatestProject;

import image1 from "../../../../assets/soalar-pic-01.jpg";
import image2 from "../../../../assets/soalar-pic-02.jpg";
import image3 from "../../../../assets/soalar-pic-03.jpg";
import image4 from "../../../../assets/soalar-pic-04.jpg";

import React from "react";
import "./OurLatestProject.css";

const OurLatestProject = () => {
  const projects = [
    {
      image: image1,
    },
    {
      image: image2,
    },
    {
      image: image3,
    },
    {
      image: image4,
    },
  ];
  return (
    <>
      <div className="container Latest-project">
        <div className="about-Latest-project">
          <p className="latest-project-subheading">Latest Project</p>
          <h2 className="latest-project-heading">Our Latest Projects</h2>
        </div>
        <div className="row">
          <div className="col-12 col-md-3">
            <div className="Latest-project-box">
              {projects.map((item, index) => (
                <div key={index} className="project-item">
                  <img className="about-latest-image" src={item.image} alt="" />

                  <div className="plus-icon">
                    <p>+</p>
                  </div>

                  <div className="about-latest-text">
                    <div className="bar"></div>
                    <p className="about-latest-para">SOLAR ENERGY</p>
                    <h4 className="about-latest-header">
                      Maximizing Solar
                      <br /> ROI
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OurLatestProject;
