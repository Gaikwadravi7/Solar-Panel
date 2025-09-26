import React from "react";
import { IoIosArrowBack } from "react-icons/io";
import "./projectHeader.css";
const projectHeader = ({ title, breadcrumb }) => {
  return (
    <>
      <div className="project-page">
        <div className="projectText">
          <h1>{title}</h1>
          <div className="project-icon">
            <p>
              <span>Home</span> <IoIosArrowBack /> {breadcrumb}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default projectHeader;
