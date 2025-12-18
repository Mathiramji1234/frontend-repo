// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import Navbar from "./Navbar";
import Home from "./Home";
import Products from "./Products";
import Cart from "./Cart";
import Contact from "./Contact";
import Login from "./Login";
import ProductDetail from "./ProductDetail";
import './App.css'
// import './home.css'
// import './navbar.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"

function App() {            //Component
    return (
        <BrowserRouter>
        <Navbar />          {/*Component Call */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        </BrowserRouter>
    );
}

export default App