import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import BookList from "../components/BookList";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Home = () => {
  const { books, deleteBook } = useContext(BookContext);

  // Delete ke saath toast notification
  const handleDelete = (id) => {
    deleteBook(id);
    toast.success("📕 Book deleted successfully!", {
      style: {
        background: "#1f2937", // premium dark background
        color: "#f9fafb", // light text
        borderRadius: "10px",
        padding: "12px 16px",
      },
      iconTheme: {
        primary: "#facc15", // golden icon
        secondary: "#1f2937",
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide text-yellow-400 drop-shadow">
          📚 Book Store
        </h1>
        <Link
          to="/add"
          className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-semibold px-5 py-2 rounded-xl shadow-md transition"
        >
          + Add Book
        </Link>
      </div>

      {/* Book List */}
      <BookList books={books} onDelete={handleDelete} />
    </div>
  );
};

export default Home;
