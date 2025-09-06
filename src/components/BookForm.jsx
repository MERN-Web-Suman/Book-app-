
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const BookForm = ({ initialData, onSubmit }) => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.author) {
      toast.error("⚠️ Title & Author are required!");
      return;
    }

    onSubmit(form);
    toast.success(initialData ? "📖 Book Updated Successfully!" : "📚 New Book Added!");
    setForm({ title: "", author: "", price: "", category: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 
                 rounded-2xl shadow-xl space-y-4 border border-indigo-200"
    >
      <h2 className="text-2xl font-bold text-indigo-700 text-center">
        {initialData ? "✏️ Edit Book" : "➕ Add New Book"}
      </h2>

      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="📘 Book Title"
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 
                   focus:ring-indigo-400 shadow-sm"
      />
      <input
        type="text"
        name="author"
        value={form.author}
        onChange={handleChange}
        placeholder="✍️ Author"
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 
                   focus:ring-indigo-400 shadow-sm"
      />
      <input
        type="number"
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="💰 Price"
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 
                   focus:ring-indigo-400 shadow-sm"
      />
      <input
        type="text"
        name="category"
        value={form.category}
        onChange={handleChange}
        placeholder="📂 Category"
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 
                   focus:ring-indigo-400 shadow-sm"
      />

      <button
        type="submit"
        className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 
                   text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
      >
        {initialData ? "Update Book ✅" : "Save Book 📚"}
      </button>
    </form>
  );
};

export default BookForm;