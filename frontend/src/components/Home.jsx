import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const route = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">

      {/* 1️⃣ Hero Section */}
      <section className="bg-indigo-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Digital Sweet Shop Management Platform
          </h1>
          <p className="text-lg text-indigo-100 max-w-2xl mx-auto">
            An all-in-one web solution to manage sweet inventory, sales,
            customers, and administrative operations efficiently.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
              Explore Products
            </button>
            <button className="border border-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-500 transition">
              Admin Panel
            </button>
          </div>
        </div>
      </section>

      {/* 2️⃣ About Section */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            About the Application
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            This web-based application is designed to simplify sweet shop
            operations by providing efficient inventory control, secure user
            authentication, and a smooth purchasing workflow for customers.
          </p>
        </div>
      </section>

      {/* 3️⃣ Features Section */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-10">
            Core Features
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl shadow bg-gray-50">
              <h3 className="font-semibold mb-2">Real-Time Inventory Control</h3>
              <p className="text-sm text-gray-600">
                Maintain accurate stock levels with instant updates and alerts.
              </p>
            </div>
            <div className="p-6 rounded-xl shadow bg-gray-50">
              <h3 className="font-semibold mb-2">Role-Based Access</h3>
              <p className="text-sm text-gray-600">
                Separate access for administrators and customers with secure
                authentication.
              </p>
            </div>
            <div className="p-6 rounded-xl shadow bg-gray-50">
              <h3 className="font-semibold mb-2">Smart Order Processing</h3>
              <p className="text-sm text-gray-600">
                Orders are allowed only when products are available in stock.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ How It Works Section */}
      <section className="py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-10">
            System Workflow
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center">
              <h3 className="font-semibold mb-2">1. Secure Login</h3>
              <p className="text-sm text-gray-600">
                Users and admins authenticate using secure credentials.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold mb-2">2. Browse & Manage</h3>
              <p className="text-sm text-gray-600">
                Customers explore sweets while admins manage inventory.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold mb-2">3. Place Orders</h3>
              <p className="text-sm text-gray-600">
                Customers purchase sweets with real-time stock validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ Call To Action Section */}
      <section className="py-16 px-4 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Start Managing Your Sweet Shop Digitally
          </h2>
          <p className="text-indigo-100 mb-6">
            Improve efficiency, accuracy, and customer experience with our
            smart management system.
          </p>
          <button
            onClick={() => route("/login")}
            className="bg-white text-indigo-600 px-8 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Login to Continue
          </button>
        </div>
      </section>

      {/* 6️⃣ Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
        © 2025 Digital Sweet Shop Management System. All rights reserved.
      </footer>

    </div>
  );
}

export default Home;
