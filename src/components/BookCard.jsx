
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const BookCard = ({ book, onDelete }) => {
  const handleDelete = () => {
    onDelete(book.id);
    toast.error(`${book.title} deleted!`, {
      style: {
        borderRadius: "10px",
        background: "#1f2937", // dark background
        color: "#fff",
      },
      iconTheme: {
        primary: "#ef4444", // red
        secondary: "#fff",
      },
    });
  };

  return (
    <div className="p-4 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-[1.02] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
      <h2 className="text-xl font-bold break-words">{book.title}</h2>
      <p className="text-sm opacity-90">Author: {book.author}</p>
      <p className="font-semibold">₹{book.price}</p>
      <p className="text-sm opacity-90">Category: {book.category}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <Link
          to={`/edit/${book.id}`}
          className="bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition w-full sm:w-auto text-center"
        >
          ✏️ Edit
        </Link>
        <button
          onClick={handleDelete}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-medium transition w-full sm:w-auto"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;
