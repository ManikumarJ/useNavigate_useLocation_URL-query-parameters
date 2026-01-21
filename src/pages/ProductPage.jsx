import { useLocation } from "react-router-dom";
import { useState } from "react";

const ProductPage = () => {
  const location = useLocation();
  const { name, price } = location.state;

  const [updatedPrice, setUpdatedPrice] = useState(price);

  return (
    <div>
      <h2>Product Page</h2>

      <p>Product Name: {name}</p>

      <input type="number" value={updatedPrice} onChange={(e) => setUpdatedPrice(e.target.value)}  />

      <p>Updated Price: {updatedPrice}</p>
    </div>
  );
};

export default ProductPage;
