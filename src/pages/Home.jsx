import { useEffect, useState, useRef } from "react";
import {
  Container,
  Row,
  Col,
  Spinner,
  Alert,
  Pagination,
  Offcanvas,
  Button,
} from "react-bootstrap";
import { getBooks } from "../services/api.js";
import BookCard from "../components/BookCard .jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = ({ searchQuery }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [showSidebar, setShowSidebar] = useState(false);

  const limit = 12;
  const maxPages = 10;

  const contentRef = useRef(null);
  const debounceRef = useRef(null); // <-- ref to store timeout

  // Reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  // Fetch books with simple debounce
  useEffect(() => {
    // Clear previous timeout
    if (debounceRef.current) clearTimeout(debounceRef.current);

    // Set new timeout
    debounceRef.current = setTimeout(() => {
      fetchBooks();
    }, 500); // 500ms delay

    return () => clearTimeout(debounceRef.current);
  }, [selectedCategory, page, searchQuery]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getBooks(selectedCategory, page, limit, searchQuery);
      setBooks(data);

      contentRef.current?.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      setError("Failed to fetch books");
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setPage(1);
  };

  return (
    <Container fluid className="vh-100" style={{backgroundColor:"#FFF5EE"}}>
      {/* Sidebar Offcanvas for mobile */}
      <Offcanvas
        show={showSidebar}
        onHide={() => setShowSidebar(false)}
        placement="start"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Categories</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="bg-dark">
          <CategoryFilter
            onSelect={(cat) => {
              handleCategoryChange(cat);
              setShowSidebar(false);
            }}
          />
        </Offcanvas.Body>
      </Offcanvas>

      <Row className="h-100">
        {/* Sidebar for desktop */}
        <Col
          md={3}
          lg={2}
          className="d-none d-md-block border-end bg-dark position-sticky top-0 h-100 p-3"
        >
          <CategoryFilter onSelect={handleCategoryChange} />
        </Col>

        {/* Books Section */}
        <Col
          md={9}
          lg={10}
          className="h-100 overflow-auto p-4"
          ref={contentRef}
        >
          {/* Mobile categories toggle */}
          <div className="d-md-none mb-3">
            <Button
              variant="dark"
              className="w-100"
              onClick={() => setShowSidebar(true)}
            >
              ☰ Categories
            </Button>
          </div>

          <h2 className="text-center">Books Details</h2>
          <hr />

          {loading && (
            <div className="text-center my-4">
              <Spinner animation="border" />
            </div>
          )}

          {error && <Alert variant="danger">{error}</Alert>}

          <Row className="g-4">
            {books.map((book) => (
              <Col key={book.id} xs={12} sm={6} md={4} lg={3}>
                <BookCard book={book} />
              </Col>
            ))}
          </Row>

          {books.length > 0 && (
            <div className="d-flex justify-content-center mt-4">
              <Pagination>
                <Pagination.Prev
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                />
                {[...Array(maxPages)].map((_, i) => (
                  <Pagination.Item
                    key={i}
                    active={page === i + 1}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </Pagination.Item>
                ))}
                <Pagination.Next
                  disabled={books.length < limit}
                  onClick={() => setPage(page + 1)}
                />
              </Pagination>
            </div>
          )}
        </Col>
      </Row>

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

export default Home;
