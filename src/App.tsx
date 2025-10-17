import { Route, Routes } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import User from "./components/User";
import Products from "./components/Products";
import Cart from "./components/Cart";
import PaymentPage from "./components/PaymentPage";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/user-registration" element={<User />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
