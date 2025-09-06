import BookCard from "./BookCard";
import toast, { Toaster } from "react-hot-toast";

const BookList = ({ books, onDelete }) => {
  const handleDelete = (id) => {
    onDelete(id);
    toast.error("❌ Book Deleted Successfully!", {
      style: {
        background: "#1e293b", // dark premium background
        color: "#f1f5f9", // light text
        borderRadius: "12px",
        padding: "12px",
      },
      iconTheme: {
        primary: "#ef4444", // red icon
        secondary: "#fff",
      },
    });
  };

  return (
    <div className="bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] min-h-screen p-4 sm:p-6 rounded-xl shadow-lg">
      {/* Toast Container */}
      <Toaster position="top-right" reverseOrder={false} />

      {books.length === 0 ? (
        <p className="text-center text-gray-300 text-lg font-medium">
          📖 No books available, please add some!
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <BookCard key={book.id} book={book} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;
