import React, { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  // Fetch API data
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // Simple search (no memo)
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">

      {/* NAVBAR */}
      <div className="w-full flex items-center justify-between px-8 py-4 shadow-sm bg-white">
        <div className="flex items-center gap-3 text-2xl font-bold select-none">
          <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center text-xl">
            W3
          </div>
          <span className="tracking-tight">Shopping Cart</span>
        </div>

        {/* SEARCH BAR */}
        <div className="relative w-96">
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-gray-300 bg-gray-100 rounded-2xl pl-14 pr-4 py-3 
                       text-lg focus:outline-none focus:ring-2 focus:ring-black 
                       shadow-sm hover:bg-gray-200 transition"
          />
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 text-xl">🔍</span>
        </div>
      </div>

      {/* TITLE */}
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold mb-2">Store</h1>
        <p className="text-gray-600 text-lg">Buy with web3 wallet!</p>
      </div>

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto p-6 mt-10">
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 text-lg col-span-3">No products found...</p>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow p-5 flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-56 object-contain mb-4"
              />

              <h2 className="text-lg font-semibold text-center mb-2">
                {product.title}
              </h2>

              {/* PRICE */}
              <p className="text-gray-900 font-bold text-xl mb-4">
                ${product.price}
              </p>

              {/* BUTTON */}
              <button className="bg-black text-white py-3 px-8 rounded-2xl text-lg shadow hover:shadow-lg transition">
                Buy Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
