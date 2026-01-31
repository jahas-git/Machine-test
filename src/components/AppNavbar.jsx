import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { Navbar, Nav, Container, Badge, Form, FormControl, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaBook } from "react-icons/fa";

const AppNavbar = ({ onSearch }) => {
  const { cart } = useCart();
  const [query, setQuery] = useState('');

  // Simple debounce using useEffect
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (onSearch) onSearch(query);
    }, 500); // 500ms delay

    return () => clearTimeout(timeout); // cleanup
  }, [query, onSearch]);

  return (
    <Navbar expand="lg" sticky="top" style={{ backgroundColor: "#1E3A8A" }} variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <FaBook /> BookStore
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
          </Nav>

          <Form className="d-flex mx-auto" onSubmit={(e) => e.preventDefault()}>
            <FormControl
              type="search"
              placeholder="Search books..."
              className="me-2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button variant="light" onClick={() => onSearch(query)}>
              🔍
            </Button>
          </Form>

          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/cart">
              Cart{" "}
              {cart.length > 0 && (
                <Badge bg="success" pill>{cart.length}</Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
