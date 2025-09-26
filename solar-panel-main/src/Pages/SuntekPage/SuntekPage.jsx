// import React from "react";
// import Suntek from "../../assets/suntek-solar-heater.jpg";
// const SuntekPage = () => {
//   const leftPoints = [
//     "High-quality solar panels",
//     "Energy efficient",
//     "Weather resistant",
//   ];

//   const rightPoints = [
//     "Easy installation",
//     "Low maintenance",
//     "Cost-effective",
//   ];

//   const capacityData = [
//     { capacity: "100 liters per day", persons: "2 to 3 Person" },
//     { capacity: "150 liters per day", persons: "3 to 5 Person" },
//     { capacity: "200 liters per day", persons: "5 to 7 Person" },
//     { capacity: "250 liters per day", persons: "8 to 9 Person" },
//     { capacity: "300 liters per day", persons: "10 to 14 Person" },
//     { capacity: "500 liters per day", persons: "15 to 20 Person" },
//     { capacity: "650 liters per day", persons: "20 to 25 Person" },
//     { capacity: "700 liters per day", persons: "25 to 30 Person" },
//   ];

//   return (
//     <div className="container py-5">
//       {/* Content 1 */}
//       <div className="row mb-5">
//         <div className="col-md-4">
//           <div className="card border-0 shadow-sm h-100">
//             <img
//               src={Suntek}
//               alt="Suntek Water Heater"
//               className="img-fluid rounded-3"
//             />
//           </div>
//         </div>
//         <div className="col-md-8">
//           <h2 className="mb-4">SUNTEK WATERHEATER</h2>
//           <div className="pe-md-4">
//             <p className="mb-3">
//               The Suntek Water Heater offers a 10-year guarantee and is designed
//               to perform well in salty and heavy water conditions. It features
//               electric feedback and is available in capacities ranging from 100
//               liters to 700 liters. With an 80-hour heat retention capacity, it
//               ensures efficient water heating. The system can serve 2 to 30
//               people depending on the chosen capacity. For example, 100 liters
//               is ideal for 2 to 3 persons, while 700 liters can support 25 to 30
//               persons. This makes it a reliable and scalable option for
//               households and commercial use.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Content 2 */}
//       <div className="row mb-5 align-items-center">
//         <div className="col-md-4">
//           <div className="card border-0 shadow-sm p-4 h-100">
//             {leftPoints.map((point, index) => (
//               <div key={index} className="d-flex align-items-center mb-3">
//                 <i className="bi bi-check-circle-fill text-success me-2"></i>
//                 <span>{point}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="col-md-4 text-center my-4 my-md-0">
//           <img
//             src={Suntek}
//             alt="Suntek Logo"
//             className="img-fluid rounded-circle shadow-sm"
//             style={{ maxWidth: "200px" }}
//           />
//         </div>
//         <div className="col-md-4">
//           <div className="card border-0 shadow-sm p-4 h-100">
//             {rightPoints.map((point, index) => (
//               <div key={index} className="d-flex align-items-center mb-3">
//                 <i className="bi bi-check-circle-fill text-success me-2"></i>
//                 <span>{point}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Content 3 */}
//       <div className="row justify-content-center">
//         <div className="col-md-8">
//           <div className="card border-0 shadow-sm">
//             <div className="card-body">
//               <h3 className="text-center mb-4">Capacity Guide</h3>
//               <div className="table-responsive">
//                 <table className="table table-hover">
//                   <thead className="table-light">
//                     <tr>
//                       <th>Capacity</th>
//                       <th>Recommended For</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {capacityData.map((item, index) => (
//                       <tr key={index}>
//                         <td>{item.capacity}</td>
//                         <td>{item.persons}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SuntekPage;

import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import "../SuntekPage/suntekPage.css";
// import ProjectHeader from "../../Component/Project/ProjectHeader/ProjectHeader";
import AboutHeader from '../../Component/About/AboutHeader/AboutHeader';

import { FaChartLine, FaCheck, FaGlobe, FaRecycle } from "react-icons/fa";
import waterHeater from "../../assets/suntek-solar-heater.jpg";

const AboutBattery = () => {
  const features = [
    "10 year Guarantee",
    "Good for salty and heavy water",
    "Electric feedback",
    "vailable in 100 liters to 700 liters",
    "High-Quality waterheater",
    "80 Hours of capacitive to content water temperature",
    "Low maintenance",
    "Cost-effective",
  ];
  return (
    <>
       {/* <ProjectHeader title="" breadcrumb="" /> */}
       <AboutHeader title="Our Water Heater" breadcrumb="Water Heater" />
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <h2 className="battery-highlight-text mb-5">Suntek WaterHeater</h2>
        </div>
        <div className="container">
          <div className="row align-items-center mb-2">
            <div className="col-12 col-md-6 order-1">
              <div className="aboutBatteryImg mb-2">
                <img
                  className="img-fluid"
                  src={waterHeater}
                  alt="Battery and Inverters"
                />
              </div>
            </div>

            <div className="col-12 col-md-6 order-2 battery-para">
              <h2 className="battery-highlight-text">Our Water Heater</h2>
              <p>
                The Suntek Water Heater offers a 10-year guarantee and is
                designed to perform well in salty and heavy water conditions. It
                features electric feedback and is available in capacities
                ranging from 100 liters to 700 liters. With an 80-hour heat
                retention capacity, it ensures efficient water heating. The
                system can serve 2 to 30 people depending on the chosen
                capacity. For example, 100 liters is ideal for 2 to 3 persons,
                while 700 liters can support 25 to 30 persons. This makes it a
                reliable and scalable option for households and commercial use.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="col-md-12">
          <h2 className="battery-highlight-text">
            Why Choose Our WaterHeater?
          </h2>
          <div className="container">
            <div className="row">
              {[0, 1].map((col) => (
                <div key={col} className="col-md-6">
                  <ul className="Battery-feature-list">
                    {features
                      .slice(col * 4, col * 4 + 4)
                      .map((feature, index) => (
                        <li key={index} className="Battery-feature-item">
                          <FaCheck className="check-icon" /> {feature}
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container stats-container">
        <div className="row d-flex gap-4 justify-content-center">
          <div className="col-12 col-md-3 battery-stat-box">
            <FaChartLine className="battery-stat-icon" />
            <h3>98% Efficiency</h3>
            <p>
              Experience industry-leading energy conversion efficiency for
              maximum performance.
            </p>
          </div>
          <div className="col-12 col-md-3 battery-stat-box">
            <FaRecycle className="battery-stat-icon" />
            <h3>100% Recyclable</h3>
            <p>
              Our batteries and inverters are made from sustainable materials,
              ensuring eco-friendliness.
            </p>
          </div>
          <div className="col-12 col-md-3 battery-stat-box">
            <FaGlobe className="battery-stat-icon" />
            <h3>10,000+ Installations</h3>
            <p>
              Trusted by thousands of customers worldwide for reliable energy
              solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default AboutBattery;
