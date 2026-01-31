import { Container, Row, Col, Card, Button, Alert } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <Container className="py-5 text-center">
        <Alert variant="info">
          Your cart is empty
        </Alert>

        <Button variant="primary" onClick={() => navigate("/")}>
          Browse Books
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">🛒 Your Cart</h2>

      <Row>
        <Col md={8}>
          {cart.map((book) => {
            const info = book.volumeInfo;

            return (
              <Card key={book.id} className="mb-3 shadow-sm">
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={2}>
                      <img
                    src={
                      info.imageLinks?.smallThumbnail ||
                      "https://via.placeholder.com/100"
                        }
                     alt={info.title}
                        className="img-fluid rounded"
                      />
                    </Col>

                    <Col md={7}>
                      <h6 className="mb-1">{info.title}</h6>
                      <p className="text-muted small mb-0">
                        {info.authors?.[0] || "Unknown Author"}
                      </p>
                      <p className="text-muted small">
               {info.categories?.[0] || "General"}
                      </p>
                    </Col>

                    <Col md={3} className="text-end">
                      <Button
                        variant="outline-danger"
                        size="sm"
              onClick={() => removeFromCart(book.id)}
                      >
                        Remove
              </Button>
                    </Col>
              </Row>
                </Card.Body>
              </Card>
            );
          })}
        </Col>

        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <h5>Summary</h5>
              <hr />

              <p>
                <strong>Total Items:</strong> {cart.length}
              </p>

              <Button
                variant="success"
                className="w-100"
                
              >
                Proceed to Checkout
              </Button>

              <small className="text-muted d-block mt-2">
                Checkout coming soon 
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
