import React from "react";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (cart.length === 0) {
    return <h2 className="text-center text-xl mt-10">🛒 Your cart is empty</h2>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border p-4 rounded-lg shadow-sm"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600">${item.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="px-2 bg-gray-300 rounded"
                onClick={() => updateQty(item.id, item.qty - 1)}
              >
                -
              </button>
              <span>{item.qty}</span>
              <button
                className="px-2 bg-gray-300 rounded"
                onClick={() => updateQty(item.id, item.qty + 1)}
              >
                +
              </button>
            </div>

            <div className="flex items-center gap-3">
              <p className="font-bold">${(item.price * item.qty).toFixed(2)}</p>
              <button
                className="text-red-500"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center border-t pt-4">
        <h3 className="text-xl font-semibold">Total: ${total.toFixed(2)}</h3>
        <button
          onClick={clearCart}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default CartPage;
