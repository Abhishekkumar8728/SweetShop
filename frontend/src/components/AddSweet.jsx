import React, { useState } from "react";
import { addSweet } from "../api/sweetApi";

const indianSweets = [
  { name: "Gulab Jamun", price: 25 },
  { name: "Rasgulla", price: 20 },
  { name: "Rasmalai", price: 40 },
  { name: "Kaju Katli", price: 60 },
  { name: "Motichoor Laddu", price: 30 },
  { name: "Besan Laddu", price: 25 },
  { name: "Boondi Laddu", price: 25 },
  { name: "Jalebi", price: 20 },
  { name: "Imarti", price: 30 },
  { name: "Mysore Pak", price: 35 },
  { name: "Soan Papdi", price: 20 },
  { name: "Peda", price: 25 },
  { name: "Malpua", price: 30 },
  { name: "Kalakand", price: 40 },
  { name: "Milk Cake", price: 45 },
  { name: "Chum Chum", price: 25 },
  { name: "Sandesh", price: 30 },
  { name: "Balushahi", price: 35 },
  { name: "Modak", price: 40 },
  { name: "Halwa", price: 30 },
  { name: "Barfi", price: 35 },
  { name: "Khoya Roll", price: 40 },
  { name: "Dry Fruit Laddu", price: 50 },
  { name: "Anjeer Roll", price: 60 },
  { name: "Pista Barfi", price: 55 },
];

function AddSweet() {
  const [form, setForm] = useState({
    name: "",
    category: "Indian Sweet",
    price: "",
    quantity: "",
  });

  const handleSweetChange = (sweetName) => {
    const sweet = indianSweets.find((s) => s.name === sweetName);
    setForm({
      ...form,
      name: sweet.name,
      price: sweet.price,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addSweet(form);
    alert("Sweet added successfully 🍬");
    setForm({ name: "", category: "Indian Sweet", price: "", quantity: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 space-y-4"
      >
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          Add New Sweet
        </h2>
        <p className="text-sm text-gray-600 text-center">
          Manage sweet inventory with Indian pricing (₹)
        </p>

        {/* Sweet Name */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Sweet Name
          </label>
          <select
            value={form.name}
            onChange={(e) => handleSweetChange(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg mt-1"
            required
          >
            <option value="">Select Sweet</option>
            {indianSweets.map((sweet) => (
              <option key={sweet.name} value={sweet.name}>
                {sweet.name} (₹{sweet.price}/piece)
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Category
          </label>
          <input
            value={form.category}
            disabled
            className="w-full border px-3 py-2 rounded-lg mt-1 bg-gray-100"
          />
        </div>

        {/* Price */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Price (₹ per piece)
          </label>
          <input
            type="number"
            value={form.price}
            readOnly
            className="w-full border px-3 py-2 rounded-lg mt-1 bg-gray-100"
          />
        </div>

        {/* Quantity */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Available Quantity
          </label>
          <input
            type="number"
            placeholder="Enter quantity"
            value={form.quantity}
            onChange={(e) =>
              setForm({ ...form, quantity: e.target.value })
            }
            className="w-full border px-3 py-2 rounded-lg mt-1"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-indigo-600 text-white w-full py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Add Sweet to Inventory
        </button>
      </form>
    </div>
  );
}

export default AddSweet;
