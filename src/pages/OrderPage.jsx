import { useNavigate } from "react-router-dom";

const OrderPage = () => {
  const navigate = useNavigate();

  const order = {
    orderId: 101,
    product: "Mobile Phone",
    status: "Pending",
  };

  return (
    <div>
      <h2>Order Page</h2>

      <p>Order ID: {order.orderId}</p>
      <p>Product: {order.product}</p>

      <button onClick={() => navigate("/order-status", { state: order })}>
        View Order Status
      </button>

    </div>
  );
};

export default OrderPage;
