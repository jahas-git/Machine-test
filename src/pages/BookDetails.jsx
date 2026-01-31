import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Badge,
} from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";

const API_KEY = import.meta.env.VITE_BOOKS_API_KEY;

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [price, setPrice] = useState(0);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes/${id}?key=${API_KEY}`
      );
      setBook(res.data);

      const randomPrice = Math.floor(Math.random() * (2000 - 100 + 1)) + 100;
      setPrice(randomPrice);
    } catch (error) {
      console.error("Failed to fetch book");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart({ ...book, price });

    toast.success(`${book.volumeInfo.title} added to cart`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!book) {
    return <p className="text-center mt-5">Book not found</p>;
  }

  const info = book.volumeInfo;

  return (
    <Container className="py-5">
      <Button
        variant="outline-secondary"  className="mb-4"
       onClick={() => navigate(-1)}
      >
        ← Back
      </Button>

      <Card className="shadow border-0">
        <Card.Body>
          <Row>
        <Col md={4} className="text-center mb-4 mb-md-0">
              <img
                src={info.imageLinks?.thumbnail || "https://via.placeholder.com/200x300"}
            alt={info.title}
                className="img-fluid rounded shadow-sm"
                style={{ maxHeight: "350px", objectFit: "cover" }}
              />
            </Col>

            <Col md={8}>
              <h2 className="fw-bold mb-2">{info.title}</h2>

              <p className="text-muted mb-2">
                <strong>Author:</strong> {info.authors?.join(", ") || "Not available"}
              </p>

              <div className="mb-3">
                <Badge bg="primary">{info.categories?.[0] || "General"}</Badge>
              </div>

              <h4 className="text-success mb-3">₹{price}</h4>

              <hr />

              <h5>Description</h5>
              <p className="text-secondary mb-4">
                {info.description || "No description available"}
              </p>
            <Button variant="success" size="lg" onClick={handleAddToCart}>
                Add to Cart
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>
         <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </Container>
  );
};

export default BookDetails;
