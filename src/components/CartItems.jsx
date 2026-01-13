import React from "react";
import { useProducts } from "../context/ProductContext";

const CartItems = () => {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart
  } = useProducts();

  if (cartItems.length === 0) {
    return <h2 className="text-center mt-10 text-gray-500">Cart is empty</h2>;
  }

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {cartItems.map(item => (
        <div
          key={item.id}
          className="flex gap-4 items-center border p-4 mb-3 rounded"
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-25 h-20"
          />

          <div className="flex-1">
            <h3 className="font-semibold text-xl">{item.title}</h3>
            <p>Price: ${item.price}</p>
            <p className="text-gray-600">Qty: {item.quantity}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              −
            </button>

            <span className="font-bold">{item.quantity}</span>

            <button
              onClick={() => increaseQty(item.id)}
              className="px-3 py-1 bg-green-500 text-white rounded"
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-4 px-3 py-1 bg-gray-800 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="text-right mt-4 font-bold text-xl">
        Total: ${totalPrice.toFixed(2)}
      </div>
    </div>
  );
};

export default CartItems;
