const axios = require("axios");

// Base URL for the Book Management API.
// Change this if your backend uses a different URL or route.
const API_URL = "http://localhost:3000/api/books";

const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  headers: { "Content-Type": "application/json" }
});

function handleError(error) {
  if (error.response) {
    if (error.response.status === 404) {
      console.error("Book not found.");
    } else {
      console.error("Request failed:", error.response.status, error.response.data);
    }
  } else if (error.request) {
    console.error("No response from server. Check that the API is running.");
  } else {
    console.error("Request setup error:", error.message);
  }
  return null;
}

// Retrieve all books.
async function getAllBooks() {
  try {
    const response = await api.get("/");
    return response.data;
  } catch (error) {
    return handleError(error);
  }
}

// Retrieve books by author.
async function getBooksByAuthor(author) {
  try {
    const response = await api.get("/", { params: { author } });
    return response.data;
  } catch (error) {
    return handleError(error);
  }
}

// Retrieve books by title.
async function getBooksByTitle(title) {
  try {
    const response = await api.get("/", { params: { title } });
    return response.data;
  } catch (error) {
    return handleError(error);
  }
}

// Retrieve a book by ISBN.
async function getBookByISBN(isbn) {
  try {
    const response = await api.get("/", { params: { isbn } });
    const books = response.data;

    // If the API returns a list, handle an empty result as not found.
    if (Array.isArray(books) && books.length === 0) {
      console.error("Book not found for ISBN:", isbn);
      return null;
    }

    return books;
  } catch (error) {
    return handleError(error);
  }
}

module.exports = {
  getAllBooks,
  getBooksByAuthor,
  getBooksByTitle,
  getBookByISBN
};
