import { Routes, Route } from "react-router-dom";
import Navbar from "./file/Navbar";
import Home from "./file/Home";
import Menu from "./file/Menu";
import About from "./file/About";
import Cart from "./file/Cart";
import { useState } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <>
      <Navbar cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu cart={cart} setCart={setCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>
    </>
  );
}

export default App;
