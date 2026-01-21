import { useLocation } from "react-router-dom";
import { useState } from "react";

const OrderStatus = () => {
  const location = useLocation();

  const { orderId, product, status } = location.state;

  const [orderStatus, setOrderStatus] = useState(status);

  return (
    <div>
      <h2>Order Status :</h2>

      <p>Order ID: {orderId}</p>
      <p>Product: {product}</p>
      <p>Status: {orderStatus}</p>

      <button onClick={() => setOrderStatus("Delivered")}> Mark as Delivered
      </button>
    </div>
  );
};

export default OrderStatus;
