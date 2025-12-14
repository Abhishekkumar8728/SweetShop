import React, { useState } from "react";
import { searchSweets } from "../api/sweetApi";

const exampleSweets = [
  "Gulab Jamun (₹25)",
  "Rasgulla (₹20)",
  "Rasmalai (₹40)",
  "Kaju Katli (₹60)",
  "Motichoor Laddu (₹30)",
  "Jalebi (₹20)",
  "Mysore Pak (₹35)",
  "Milk Cake (₹45)",
  "Pista Barfi (₹55)",
];

function SweetSearch() {
  const [searchType, setSearchType] = useState("name");
  const [query, setQuery] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError("");

      let params = {};

      if (searchType === "name") {
        if (!query.trim()) return;
        params.name = query;
      }

      if (searchType === "category") {
        if (!query.trim()) return;
        params.category = query;
      }

      if (searchType === "price") {
        if (!minPrice && !maxPrice) return;
        params.minPrice = minPrice;
        params.maxPrice = maxPrice;
      }

      const res = await searchSweets(params);
      setResults(res.data);
    } catch (err) {
      setError("Unable to fetch sweets. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4">

      {/* Heading */}
      <div className="text-center mt-6 mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">
          Search Indian Sweets 🍬
        </h2>
        <p className="text-sm text-gray-600">
          Find sweets by name, category, or price range (₹)
        </p>
      </div>

      {/* Search Controls */}
      <div className="bg-white p-4 rounded-xl shadow space-y-3">

        {/* Select */}
        <select
          value={searchType}
          onChange={(e) => {
            setSearchType(e.target.value);
            setQuery("");
            setMinPrice("");
            setMaxPrice("");
            setResults([]);
          }}
          className="border px-3 py-2 rounded w-full sm:w-72"
        >
          <option value="name">Search by Sweet Name</option>
          <option value="category">Search by Category</option>
          <option value="price">Search by Price Range (₹)</option>
        </select>

        {/* Inputs */}
        <div className="flex flex-col sm:flex-row gap-2">
          {(searchType === "name" || searchType === "category") && (
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                searchType === "name"
                  ? "e.g. Gulab Jamun, Kaju Katli"
                  : "e.g. Indian Sweet"
              }
              className="border px-3 py-2 rounded w-full"
            />
          )}

          {searchType === "price" && (
            <>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min Price (₹)"
                className="border px-3 py-2 rounded w-full"
              />
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max Price (₹)"
                className="border px-3 py-2 rounded w-full"
              />
            </>
          )}

          <button
            onClick={handleSearch}
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
          >
            Search
          </button>
        </div>

        {/* Example Sweets */}
        {searchType === "name" && (
          <div className="text-xs text-gray-500 mt-2">
            Popular searches: {exampleSweets.join(", ")}
          </div>
        )}
      </div>

      {/* States */}
      {loading && (
        <p className="text-center text-gray-500 mt-6">
          Searching delicious sweets...
        </p>
      )}

      {error && (
        <p className="text-center text-red-500 mt-6">
          {error}
        </p>
      )}

      {!loading && results.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          No sweets found. Try a different search.
        </p>
      )}

      {/* Results */}
      <div className="grid gap-4 mt-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((sweet) => (
          <div
            key={sweet._id}
            className="bg-white p-4 rounded-xl shadow"
          >
            <h3 className="font-semibold text-lg">{sweet.name}</h3>
            <p className="text-sm text-gray-600">{sweet.category}</p>
            <p className="mt-1 font-medium">Price: ₹{sweet.price}</p>
            <p className="text-sm mt-1">
              Stock:{" "}
              <span
                className={
                  sweet.quantity === 0
                    ? "text-red-500"
                    : "text-green-600"
                }
              >
                {sweet.quantity}
              </span>
            </p>

            <button
              disabled={sweet.quantity === 0}
              className={`mt-3 w-full py-2 rounded text-white text-sm ${
                sweet.quantity === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {sweet.quantity === 0 ? "Out of Stock" : "Purchase Sweet"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SweetSearch;
