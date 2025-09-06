
import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import BookForm from "../components/BookForm";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AddBook = () => {
  const { addBook } = useContext(BookContext);
  const navigate = useNavigate();

  const handleAdd = (book) => {
    addBook(book);
    toast.success("✅ Book added successfully!", {
      style: {
        borderRadius: "10px",
        background: "#1E293B", // dark premium background
        color: "#fff",
        fontWeight: "500",
      },
    });
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="w-full max-w-lg bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">
          📚 Add New Book
        </h2>
        <BookForm onSubmit={handleAdd} />
      </div>
    </div>
  );
};

export default AddBook;
