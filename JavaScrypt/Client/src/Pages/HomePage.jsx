// pages/HomePage.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Main/Navbar";

export default function HomePage() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    name: "",
    min_price: "",
    max_price: "",
    category_id: "",
    difficulty_id: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const fetchTours = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters);
      const { data } = await axios.get(
        `http://localhost:3200/api/v1/tours?${queryParams.toString()}`
      );
      setTours(data.tours);
    } catch (err) {
      console.error("Failed to fetch tours:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTours();
  }, []); // fetch tours once on mount

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchTours();
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">Welcome to Service Planner!</h1>

        {/* Filters */}
        <form
          onSubmit={handleFilterSubmit}
          className="flex flex-wrap gap-4 mb-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Search by name"
            value={filters.name}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
          />
          <input
            type="number"
            name="min_price"
            placeholder="Min Price"
            value={filters.min_price}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
          />
          <input
            type="number"
            name="max_price"
            placeholder="Max Price"
            value={filters.max_price}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
          />
          <input
            type="number"
            name="category_id"
            placeholder="Category ID"
            value={filters.category_id}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
          />
          <input
            type="number"
            name="difficulty_id"
            placeholder="Difficulty ID"
            value={filters.difficulty_id}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Filter
          </button>
        </form>

        {/* Tours List */}
        {loading ? (
          <p>Loading tours...</p>
        ) : tours.length === 0 ? (
          <p>No tours found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <div
                key={tour.id}
                className="border p-4 rounded shadow hover:shadow-lg transition"
              >
                <h2 className="text-xl font-semibold mb-2">{tour.name}</h2>
                <p className="text-gray-700 mb-1">{tour.description}</p>
                <p className="text-gray-600">
                  Price: ${tour.price} | Duration: {tour.duration} days
                </p>
                <p className="text-gray-600">
                  Category: {tour.category?.name} | Difficulty:{" "}
                  {tour.difficulty?.name}
                </p>
                <p className="text-green-600 font-bold">{tour.status}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
