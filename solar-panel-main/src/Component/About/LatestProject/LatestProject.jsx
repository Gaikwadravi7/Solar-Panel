// import React from 'react'
// import './LatestProject.css'
// import image from '../../../assets/aboutKnowus.jpg'
// const LatestProject = () => {
//     const projects = [
//         {
//             image: image
//         },
//         {
//             image: image
//         },
//         {
//             image: image
//         },
//         {
//             image: image
//         },
//     ]
//     return (
//         <>
//             <div className="container Latest-project">
//                 <div className="about-Latest-project">
//                     <p className='latest-project-subheading'>Latest Project</p>
//                     <h2 className='latest-project-heading'>Our Latest Projects</h2>
//                 </div>
//                 <div className="row">
//                     <div className="col-md-3">
//                         <div className="Latest-project-box">
//                             {projects.map((item, index) => (
//                                 <div key={index} className="project-item">
//                                     <img className="about-latest-image" src={item.image} alt="" />
//                                     <div className="about-latest-text">
//                                         <p className="about-latest-para">SOLOAR ENERGY</p>
//                                         <h4 className="about-latest-header">Maximizing Solar ROI</h4>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>

//                         <button className='latest-btn'>View More</button>

//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default LatestProject

import React from "react";
import image from "../../../assets/aboutKnowus.jpg";
import "./LatestProject.css";
const LatestProject = () => {
  const projects = [
    {
      image: image,
    },
    {
      image: image,
    },
    {
      image: image,
    },
    {
      image: image,
    },
  ];
  return (
    <>
      <div className="Latest-project">
        <div className="about-Latest-project">
          <p className="latest-project-subheading">Latest Project</p>
          <h2 className="latest-project-heading">Our Latest Projects</h2>
        </div>
        <div className="row ">
          <div className="col-12">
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
                      Maximizing Solar <br /> ROI
                    </h4>
                  </div>
                </div>
              ))}
            </div>
            <div className="prject-latest-btn">
            <button className="latest-btn">View More</button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default LatestProject;
