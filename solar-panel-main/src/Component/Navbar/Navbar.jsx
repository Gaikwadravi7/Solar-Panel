import React, { useState } from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import Img from "/apple-touch-icon.png"; // Ensure correct image path

const CustomNavbar = () => {
  const [expanded, setExpanded] = useState(false); // Manage navbar state

  return (
    <Navbar expand="lg" className="navbar bg-dark " variant="dark" expanded={expanded}>
      <Container fluid>
        {/* Logo aligned to the left */}
        <Navbar.Brand as={NavLink} to="/" className="me-auto" onClick={() => setExpanded(false)}>
          <img src={Img} alt="Logo" className="image" />
        </Navbar.Brand>

        {/* Toggler button for mobile */}
        <Navbar.Toggle
          aria-controls="navbarNav"
          onClick={() => setExpanded(expanded ? false : true)}
        />

        <Navbar.Collapse id="navbarNav">
          <Nav className="ms-auto me-5">
            {/* <Nav.Link as={NavLink} to="/" className="me-4" onClick={() => setExpanded(false)}>
              Home
            </Nav.Link> */}
            <Nav.Link as={NavLink} to="/about" className="me-4" onClick={() => setExpanded(false)}>
              About
            </Nav.Link>

            <NavDropdown title="Services" id="services-dropdown" className="me-4">
              <NavDropdown.Item as={NavLink} to="/services/service1" onClick={() => setExpanded(false)}>
                Service List
              </NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to="/services/service2" onClick={() => setExpanded(false)}>
                Service Details
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Projects" id="projects-dropdown" className="me-4">
              <NavDropdown.Item as={NavLink} to="/projects/ProjectList" onClick={() => setExpanded(false)}>
                Project List
              </NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to="/projects/ProjectDetails" onClick={() => setExpanded(false)}>
                Project Details
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={NavLink} to="/contact" className="me-4" onClick={() => setExpanded(false)}>
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
