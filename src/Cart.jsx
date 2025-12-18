import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/cart`)
      .then((res) => setCartItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (cartItems.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>;
  }

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center" }}>Your Cart</h2>

      {cartItems.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}
        >
          <img src={item.image} alt={item.name} width="100" />

          <div style={{ flex: 1 }}>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>
            <p>Quantity: {item.quantity}</p>
          </div>

          <h3>₹{item.price * item.quantity}</h3>
        </div>
      ))}

      <h2 style={{ textAlign: "right" }}>
        Total: ₹{totalAmount}
      </h2>
    </div>
  );
}

export default Cart;
