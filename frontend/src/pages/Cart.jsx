import { useState } from "react";
import { api } from "../api";

export default function Cart() {
  const [cart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const checkout = async () => {
    const token = localStorage.getItem("token");

    const total = cart.reduce((sum, i) => sum + i.price, 0);

    try {
      await api.post(
        "/order",
        { items: cart, total },
        {
          headers: {
            Authorization: "Bearer " + token
          }
        }
      );

      alert("Order Placed!");
      localStorage.removeItem("cart");
    } catch (err) {
      alert("Checkout Failed (Login required)");
    }
  };

  return (
    <div>
      <h2>Cart</h2>

      {cart.map((c, i) => (
        <p key={i}>
          {c.name} - ₹{c.price}
        </p>
      ))}

      <button onClick={checkout}>
        Checkout
      </button>
    </div>
  );
}