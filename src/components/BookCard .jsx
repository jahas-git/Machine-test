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

  // Use largest available image
  const imageUrl =
    info.imageLinks?.extraLarge ||
    info.imageLinks?.large ||
    info.imageLinks?.medium ||
    info.imageLinks?.thumbnail ||
    "https://via.placeholder.com/250x350";

  return (
    <Card
      className="book-card-modern h-100 border-0 shadow-sm rounded-4 overflow-hidden"
      onClick={() => navigate(`/book/${book.id}`)}
      role="button"
    >
      <div className="image-wrapper-modern">
        <Card.Img
          variant="top"
          className="book-img-modern"
          src={imageUrl}
          alt={info.title}
        />
        <div className="overlay-modern">
          <span>View Details</span>
        </div>
      </div>

      <Card.Body className="card-body-modern d-flex flex-column">
        <Card.Title className="fs-5 fw-bold text-dark">
          {info.title || "No Title"}
        </Card.Title>

        <Card.Text className="text-secondary small mb-1">
          <strong>Author:</strong> {info.authors?.[0] || "Unknown"}
        </Card.Text>

        <Card.Text className="text-secondary small mb-3">
          <strong>Category:</strong> {info.categories?.[0] || "Uncategorized"}
        </Card.Text>

        <Button
          variant="primary"
          size="sm"
          className="w-100 mt-auto btn-modern"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BookCard;
