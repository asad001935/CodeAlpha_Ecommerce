import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState([]);
    const navigate = useNavigate();
  useEffect(() => {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    setProducts(cartItems);
    setQuantity(
      cartItems.map((item) => ({
        id: item._id,
        quantity: 1,
      }))
    );
  }, []);

  const handleIncrease = (id) => {
    const newQty = quantity.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setQuantity(newQty);
  };

  const handleDecrease = (id) => {
    const newQty = quantity.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setQuantity(newQty);
  };

  const deleteHandle = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product from the cart?"
    );
    if (!confirmDelete) return;

    const updatedProducts = products.filter((p) => p._id !== id);
    setProducts(updatedProducts);
    setQuantity(quantity.filter((q) => q.id !== id));
    localStorage.setItem("cart", JSON.stringify(updatedProducts)); 
  };

  //  Grand total calculation
  const grandTotal = products.reduce((acc, product) => {
    const qty = quantity.find((q) => q.id === product._id)?.quantity || 1;
    return acc + product.price * qty;
  }, 0);

  const PayBtnHandle = () =>{
    alert('At this time, this service is out order. Try another way. Thank you.')
  }

  const handleBack = () =>{
    navigate('/product-list');
  }

  return (
    <div className="min-h-screen pt-32 px-4 bg-gradient-to-br from-white via-slate-100 to-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        🛒 Your Cart
      </h1>

      {products.map((product) => {
        const qty = quantity.find((q) => q.id === product._id)?.quantity || 1;

        return (
          <div
            key={product._id}
            className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-6 mb-6 border border-gray-200"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="w-full sm:w-auto">
                <img
                  className="w-32 h-24 object-cover rounded-xl shadow-md"
                  src={product.image}
                  alt={product.title}
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-xl font-semibold text-gray-800">
                  {product.title}
                </h2>
                <p className="text-sm text-gray-500">{product.subtitle}</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleDecrease(product._id)}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 text-lg rounded-lg shadow"
                >
                  −
                </button>
                <span className="px-4 py-1 border rounded text-gray-700 font-medium">
                  {qty}
                </span>
                <button
                  onClick={() => handleIncrease(product._id)}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 text-lg rounded-lg shadow"
                >
                  +
                </button>
              </div>

              <div className="text-center">
                <p className="text-lg font-semibold text-green-600">
                  ${qty * product.price}
                </p>
              </div>

              <div>
                <button
                  onClick={() => deleteHandle(product._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow transition duration-300"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {products.length > 0 && (
        <div className="max-w-4xl mx-auto text-right mt-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Grand Total:{" "}
            <span className="text-green-600">${grandTotal.toFixed(2)}</span>
          </h2>
        </div>
      )}


      <div className="btn flex justify-between mt-10 mr-10">
        <button className="bg-blue-700 hover:bg-blue-800 cursor-pointer py-2 px-4 text-center text-white font-bold rounded-3xl" onClick={handleBack}>Continue ← </button>
        <button className="bg-amber-700 hover:bg-amber-800 cursor-pointer py-2 px-4 text-center text-white font-bold rounded-3xl" onClick={PayBtnHandle}>Pay online</button>
      </div>
    </div>
  );
}

export default Cart;
