const API_URL = import.meta.env.VITE_API_URL;

import { useEffect, useMemo, useState } from "react";
import BookCard from "./BookCard";
import BookModal from "./BookModal";

const GENRES = [
  { id: 1, name: "Fiction" },
  { id: 2, name: "Dystopian" },
  { id: 3, name: "Romance" },
  { id: 4, name: "Adventure" },
];

export default function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const currentYear = new Date().getFullYear();

  const emptyForm = {
    title: "",
    author: "",
    year: currentYear,
    copies: 0,
    genre_id: "",
  };

  const [form, setForm] = useState(emptyForm);

  // ---------------- FETCH BOOKS ----------------
  async function fetchBooks() {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");   

      const res = await fetch(`${API_URL}/books`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setBooks(
        data.map((b) => ({
          id: b.id,
          title: b.title,
          author: b.author,
          genre: b.genre?.name || b.genre || "",
          genre_id: b.genre?.id || b.genre_id,
          year: b.published_year,
          copies: b.available_copies,
        }))
      );
    } catch {
      setError("Failed to load books");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  // ---------------- FILTER ----------------
  const filteredBooks = useMemo(
    () => books.filter((b) => b.title.toLowerCase().includes(search.toLowerCase())),
    [books, search]
  );

  // ---------------- OPEN ADD ----------------
  function openAdd() {
    setForm(emptyForm);
    setSelectedBook(null);
    setModalOpen(true);
  }

  // ---------------- OPEN EDIT ----------------
  function openEdit(book) {
    setSelectedBook(book);
    setForm(book);
    setModalOpen(true);
  }

  // ---------------- SAVE (ADD / EDIT) ----------------
  async function saveBook(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const payload = {
      title: form.title,
      author: form.author,
      published_year: Number(form.year),
      available_copies: Number(form.copies),
      genre_id: Number(form.genre_id),
    };

    const url = selectedBook
      ? `${API_URL}/books/${selectedBook.id}`
      : `${API_URL}/books`;

    const method = selectedBook ? "PATCH" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    setModalOpen(false);
    fetchBooks();
  }

  // ---------------- DELETE ----------------
  async function deleteBook(bookId) {
    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/books/${bookId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setBooks((prev) => prev.filter((b) => b.id !== bookId));
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Books</h1>
          <p className="text-gray-600">Manage your library</p>
        </div>

        <button onClick={openAdd} className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
          + Add Book
        </button>
      </div>

      {/* Search */}
      <input
        placeholder="Search books by title"
        className="w-full border border-gray-200 bg-white rounded-md px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-black/20"
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Book List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onEdit={openEdit}
            onDelete={deleteBook}
          />
        ))}
      </div>

      {/* Modal */}
      <BookModal
        open={modalOpen}
        form={form}
        setForm={setForm}
        genres={GENRES}
        onClose={() => setModalOpen(false)}
        onSubmit={saveBook}
        isEdit={!!selectedBook}
      />
    </div>
  );
}
