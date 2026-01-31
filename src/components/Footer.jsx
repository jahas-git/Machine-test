import { Container, Row, Col, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaBook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container>
        <Row className="align-items-center">
          {/* Brand */}
          <Col md={4} className="mb-3 mb-md-0 text-center text-md-start">
            <h5 className="fw-bold">
              <FaBook className="me-2" /> BookStore
            </h5>
            <p className="mb-0 small">Your favorite place to explore books online.</p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-3 mb-md-0 text-center">
            <h6 className="fw-bold">Quick Links</h6>
            <Nav className="flex-column flex-md-row justify-content-center">
              <Nav.Link as={Link} to="/" className="text-light px-2">Home</Nav.Link>
              <Nav.Link as={Link} to="/cart" className="text-light px-2">Cart</Nav.Link>
              <Nav.Link as={Link} to="/about" className="text-light px-2">About</Nav.Link>
            </Nav>
          </Col>

          {/* Social Media */}
          <Col md={4} className="text-center text-md-end">
            <h6 className="fw-bold">Follow Us</h6>
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-light">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-light">
                <FaTwitter />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-light">
                <FaInstagram />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="bg-light mt-3" />

        <Row>
          <Col className="text-center small">
            &copy; {new Date().getFullYear()} BookStore. All rights reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
