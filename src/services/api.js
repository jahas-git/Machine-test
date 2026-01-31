import axios from "axios";

const API_KEY = import.meta.env.VITE_BOOKS_API_KEY;
const BASE_URL = "https://www.googleapis.com/books/v1/volumes";


export const getBooks = async (category = "", page = 1, limit = 12, search = "") => {
  try {
    const startIndex = (page - 1) * limit;

    let query = search ? search : "books";
    if (category) {
      query += `+subject:${category}`;
    }

    const response = await axios.get(BASE_URL, {
      params: {
        q: query,
        startIndex,
        maxResults: limit,
        key: API_KEY,
      },
    });

    return response.data.items || [];
  } catch (error) {
    console.error("Error fetching books:", error);
    return [];
  }
};
