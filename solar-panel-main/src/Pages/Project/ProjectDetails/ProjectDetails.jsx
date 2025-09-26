import React from "react";
// import OurLatestProject from "../../../Component/Project/ProjectDetails/OurLatestProject/OurLatestProject";

import ProjectDetailsContent from "../../../Component/Project/ProjectDetails/ProjectDetailsContent";
import ProjectHeader from "../../../Component/Project/ProjectHeader/ProjectHeader";
import LatestProject from "../../../Component/About/LatestProject/LatestProject";

const ProjectDetails = () => {
  return (
    <>
      <ProjectHeader title="Project" breadcrumb="Project Details" />
      <ProjectDetailsContent />
      {/* <OurLatestProject /> */}
      <LatestProject/>
    </>
  );
};

export default ProjectDetails;
