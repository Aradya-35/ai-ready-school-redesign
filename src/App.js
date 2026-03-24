import React from "react";

function App() {
  return (
    <div className="font-sans text-gray-800">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-xl font-bold text-blue-600">AI Ready School</h1>

        <div className="space-x-6 hidden md:flex items-center">
          <button className="hover:text-blue-600 transition">Products</button>
          <button className="hover:text-blue-600 transition">Solutions</button>
          <button className="hover:text-blue-600 transition">About</button>
        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition shadow">
          Book Demo
        </button>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-28 px-6 bg-gradient-to-b from-blue-50 to-white">
        <p className="text-blue-600 font-semibold mb-3">
          India’s First AI Ecosystem for Schools
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Transform Your School <br /> With AI
        </h2>

        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Empower students, teachers, and institutions with an integrated AI platform designed for real-world learning.
        </p>

        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-lg">
            Book a Demo
          </button>
          <button className="border px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            Explore Products
          </button>
        </div>
      </section>

      {/* Product Section */}
      <section className="px-8 py-20 bg-gray-50">
        <h3 className="text-3xl font-bold text-center mb-12">
          Our AI Ecosystem
        </h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ["Cypher", "AI learning companion for students"],
            ["Morpheus", "AI teaching assistant for educators"],
            ["Zion", "Powerful AI tools for schools"],
            ["NEO", "Innovation lab for future-ready skills"],
            ["Matrix", "Infrastructure to scale AI adoption"],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-2xl transition duration-300 transform hover:-translate-y-2"
            >
              <h4 className="text-xl font-semibold mb-3 text-blue-600">
                {item[0]}
              </h4>
              <p className="text-gray-600">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="text-center py-20 px-6 bg-blue-600 text-white">
        <h3 className="text-3xl font-bold mb-4">
          Ready to Future-Proof Your School?
        </h3>
        <p className="mb-6">
          Join the next generation of AI-powered education.
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Get Started
        </button>
      </section>

    </div>
  );
}

export default App;