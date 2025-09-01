import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  // Fetch products with async/await
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
        setFilteredProducts(data);

        // Extract unique categories
        const uniqueCategories = ["all", ...new Set(data.map((item) => item.category))];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  // Handle filter + sort
  useEffect(() => {
    let updatedProducts = [...products];

    // Filter by category
    if (selectedCategory !== "all") {
      updatedProducts = updatedProducts.filter(
        (p) => p.category === selectedCategory
      );
    }

    // Sort by price
    if (sortOrder === "lowToHigh") {
      updatedProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "highToLow") {
      updatedProducts.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(updatedProducts);
  }, [selectedCategory, sortOrder, products]);

  return (
    <div className="flex flex-col md:flex-row">
      {/* Sidebar Filter */}
      <aside className="md:w-1/4 bg-gray-100 p-4">
        <h2 className="text-lg font-bold mb-3">Filter by Category</h2>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                className={`w-full text-left p-2 rounded ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-white hover:bg-gray-200"
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>

        {/* Sorting Dropdown */}
        <div className="mt-6">
          <h2 className="text-lg font-bold mb-3">Sort by Price</h2>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full border rounded p-2"
          >
            <option value="default">Default</option>
            <option value="lowToHigh">Low → High</option>
            <option value="highToLow">High → Low</option>
          </select>
        </div>
      </aside>

      {/* Products Grid */}
      <main className="md:w-3/4 p-4">
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
