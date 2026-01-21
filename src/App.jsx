import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import Profile from "./pages/Profile";
import OrderPage from "./pages/OrderPage";
import OrderStatus from "./pages/OrderStatus";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product" element={<ProductPage />} />
      <Route path="/profile" element={<Profile />} />

      <Route path="/order" element={<OrderPage />} />
      <Route path="/order-status" element={<OrderStatus />} />
    </Routes>
  );
};

export default App;
