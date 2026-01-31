import { useNavigate } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import "./BookCard.css";

const BookCard = ({ book }) => {
  const info = book.volumeInfo;
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation(); 
    addToCart(book);

    toast.success(`${info.title} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
  };

  return (
    <Card
      className="h-100 shadow-sm border-0 book-card rounded-4 overflow-hidden"
      onClick={() => navigate(`/book/${book.id}`)}
      role="button"
    >
      <div className="image-wrapper">
        <Card.Img
          variant="top"
          className="book-img"
          src={info.imageLinks?.smallThumbnail || "https://via.placeholder.com/150"}
          alt={info.title}
        />
        <div className="overlay">
          <span>View Details</span>
        </div>
      </div>

      <Card.Body className="d-flex flex-column" style={{backgroundColor:"#c6c2ba"}}>
        <Card.Title className="fs-6 fw-bold">{info.title || "No title available"}</Card.Title>

        <Card.Text className="text-muted small mb-1">
          <strong>Author:</strong> {info.authors?.[0] || "Not available"}
        </Card.Text>

        <Card.Text className="text-muted small mb-2">
          <strong>Category:</strong> {info.categories?.[0] || "Not available"}
        </Card.Text>

        <Button
          variant="success"
          size="sm"
          className="w-100 mt-auto"
          onClick={handleAddToCart}
        >
           Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BookCard;
