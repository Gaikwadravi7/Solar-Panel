import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Footer from "./Component/Footer/Footer";
import Navbar from "./Component/Navbar/Navbar";
import AboutPage from "./Pages/AboutPage/AboutPage";
import ContactPage from "./Pages/ContactPage/ContactPage";
import Home from "./Pages/HomePage/Home";
import NewsPage from "./Pages/NewsPage/NewsPage";
import Page from "./Pages/Page/Page";
import ProjectDetails from "./Pages/Project/ProjectDetails/ProjectDetails";
import ProjectList from "./Pages/Project/ProjectList/ProjectList";
import ServicesPage from "./Pages/ServicesPage/ServicesPage";
import ShopPage from "./Pages/ShopPage/ShopPage";
import SuntekPage from "./Pages/SuntekPage/SuntekPage";
import ServiceDetails from "./Component/serviceComponents/ServiceDetails";
import SolarPanel from "./Pages/solarPanel/SolarPanel";
import AboutBattery from "./Pages/AboutBattery/AboutBattery";

const App = () => {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<AboutPage />} />
          <Route path="/Pages" element={<Page />} />
          <Route path="/Services" element={<ServicesPage />} />
          <Route path="/Shop" element={<ShopPage />} />
          <Route path="/News" element={<NewsPage />} />
          <Route path="/Contact" element={<ContactPage />} />
          <Route path="/Suntek" element={<SuntekPage />} />

          <Route path="/projects/ProjectList" element={<ProjectList />} />
          <Route path="/projects/ProjectDetails" element={<ProjectDetails />} />
          <Route path="/services/service1" element={<ServicesPage />} />
          <Route path="/services/service2" element={<ServiceDetails />} />
          <Route path="/Solar-Panel" element={<SolarPanel />} />
          <Route path="/About-battery" element={<AboutBattery />} />
        
        </Routes>
        <Footer />
      </Router>
    </>
  );
};

export default App;
