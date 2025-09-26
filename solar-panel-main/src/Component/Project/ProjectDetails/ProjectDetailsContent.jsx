import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import img from "../../../assets/project-main.jpg";
import "./ProjectDetailsContent.css";

const ProjectDetailsContent = () => {
  const projectDetails = [
    { label: "Date", value: "10 January, 2023" },
    { label: "Client", value: "Kodesolution Ltd" },
    { label: "Website", value: "www.domain.com" },
    { label: "Location", value: "New York, USA" },
  ];

  const items = [
    "Lorem ipsum dolor amet consectetur adipisicing elit",
    "Vitae pariatur molestiae odit quos enim",
    "Beyond more stoic this along goodness hey this",
    "Officiis autem similique sequi labore",
  ];

  return (
    <div className="container-fluid mt-1">
      {/* Image Card */}
      <div className="center">
        <div className="card border-0 rounded">
          <img
            src={img}
            className="card-img-top img-fluid rounded"
            alt="Solar Panels and Wind Turbines"
          />
        </div>
      </div>

      {/* Information Bar */}
      <div className="fluid-container py-3">
        <div className="row g-1 rounded info-bar">
          {projectDetails.map((detail, index) => (
            <div key={index} className="col-md-3 col-6">
              <div className="p-4 h-100">
                <h6 className="text-secondary mb-2">{detail.label}</h6>
                <p className="fw-bold mb-0">{detail.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fluid-container">
        {/* Image Card */}
        <div className="center">
          <div className="card border-0 rounded">
            <h4 className="fw-bold">Here to Know About This Project</h4>
            <p className="text-muted">
              Lorem ipsum, dolor sit amet consectetur, adipisicing elit.
              Asperiores, repellat aliquid. Est corrupti officiis dignissimos
              deserunt sunt minima iusto quia saepe tempora consectetur dolor
              deleniti voluptatum et, eos vitae pariatur molestiae odit quos
              enim voluptas nobis ullam voluptatem cum iste. Dolore modi, animi
              optio, dignissimos delectus pariatur similique harum eos.
            </p>
            <p className="text-muted">
              Beyond more stoic this along goodness hey this this wow manatee
              mongoose one as since a far flustered impressive manifest Lorem
              ipsum dolor sit amet, consectetur adipisicing elit. Nostrum illo
              ea ad, nam quisquam optio vel tempora, minus placeat, ut nisi quam
              quos laboriosam eos quibusdam cum atque suscipit quod dignissimos
              magni doloribus facere eius soluta possimus. Officiis, autem
              similique sequi labore aliquid corporis illo omnis voluptate optio
              possimus doloremque, error reiciendis delectus ex tempore,
              architecto eaque, inventore nihil pariatur quibusdam facere
              reprehenderit? Doloribus deleniti sapiente, dicta, dolorem unde
              deserunt quisquam. Dolore consequuntur reiciendis corporis
              perspiciatis quam fuga magnam molestiae minima culpa ab beatae vel
              itaque cumque et adipisci autem nisi qui esse in, deserunt numquam
              hic? Et, eligendi, assumen daEst corrupti officiis dignissimos.
            </p>
            <div className="row justify-content-center">
              <ul className="list-unstyled">
                {items.map((item, index) => (
                  <li
                    key={index}
                    className="d-flex align-items-center checklist-item"
                  >
                    <FaCheckCircle className="text-primary me-2" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsContent;
