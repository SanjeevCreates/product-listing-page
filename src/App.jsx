import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FilterBar from "./components/FilterBar";
import ShopLayout from "./components/ShopLayout";
import Footer from "./components/Footer";

const App = () => {
  return (
    <CartProvider>
      <Router>
        <Header />
        <Routes>
          {/* Home page: show hero + shop */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <FilterBar />
                <ShopLayout />
              </>
            }
          />
          
          {/* Other pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </Router>
    </CartProvider>
  );
};

export default App;
