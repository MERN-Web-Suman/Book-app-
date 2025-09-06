import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import BookForm from "../components/BookForm";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const EditBook = () => {
  const { books, updateBook } = useContext(BookContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const bookToEdit = books.find((b) => b.id === Number(id));

  const handleUpdate = (updated) => {
    updateBook(bookToEdit.id, { id: bookToEdit.id, ...updated });

    // ✅ Toast notification
    toast.success("📘 Book updated successfully!", {
      style: {
        borderRadius: "10px",
        background: "#0f172a", // premium dark background
        color: "#fff",
        fontWeight: "bold",
      },
      iconTheme: {
        primary: "#22c55e", // green accent
        secondary: "#fff",
      },
    });

    // redirect after update
    navigate("/");
  };

  if (!bookToEdit) return <p className="text-red-500 text-center mt-6">Book not found!</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-4">
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white text-center mb-6">
          ✍️ Edit Book
        </h2>
        <BookForm initialData={bookToEdit} onSubmit={handleUpdate} />
      </div>
    </div>
  );
};

export default EditBook;
