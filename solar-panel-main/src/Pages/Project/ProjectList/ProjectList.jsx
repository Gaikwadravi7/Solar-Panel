import React from "react";
import image1 from "../../../assets/soalar-pic-01.jpg";
import image2 from "../../../assets/soalar-pic-02.jpg";
import image3 from "../../../assets/soalar-pic-03.jpg";
import image4 from "../../../assets/soalar-pic-04.jpg";


import ProjectHeader from "../../../Component/Project/ProjectHeader/ProjectHeader";
import LatestProject from "../../../Component/About/LatestProject/LatestProject";
const ProjectList = () => {
  // const projects = [
  //   {
  //     image: image1,
  //   },
  //   {
  //     image: image2,
  //   },
  //   {
  //     image: image3,
  //   },
  //   {
  //     image: image4,
  //   },
  // ];
  return (
    <>
      <>
        <ProjectHeader title="Project" breadcrumb="Project List" />
        {/* <div className="container Latest-project">
          <div className="row">
            <div className="col-md-3">
              <div className="Latest-project-box">
                {projects.map((item, index) => (
                  <div key={index} className="project-item">
                    <img
                      className="about-latest-image"
                      src={item.image}
                      alt=""
                    />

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
        </div> */}
        <LatestProject/>
      </>
    </>
  );
};

export default ProjectList;
