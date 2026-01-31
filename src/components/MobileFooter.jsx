import { Container } from "react-bootstrap";
import { FaBook } from "react-icons/fa";

const MobileFooter = () => {
  return (
    <footer className="d-md-none bg-dark text-light py-2 fixed-bottom shadow-sm">
      <Container className="text-center small">
        <FaBook className="me-1" /> BookStore &copy; {new Date().getFullYear()}
      </Container>
    </footer>
  );
};

export default MobileFooter;
