import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductDetail() {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Failed to fetch product:", err));
  }, [id, token]);

  const backHandle = () => {
    navigate("/product-list");
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-500">
        Loading product details...
      </div>
    );
  }

  const handleAddToCart = () => {
  if (!isLoggedIn) {
    alert("In order to add, login first.");
    navigate("/login");
  } else {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    existingCart.push(product);
    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert("Product added  successfully")
    navigate('/cart');
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-100 to-gray-50 py-12 px-6 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row">
        {/* Product Image */}
        <div className="md:w-1/2 w-full">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover rounded-l-3xl"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 w-full p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              {product.title}
            </h2>

            <p className="text-gray-700 text-lg mb-4">{product.description}</p>

            <p className="text-xl font-semibold text-green-600 mb-2">
              ${product.price}
            </p>

            {product.category && (
              <span className="inline-block bg-indigo-100 text-indigo-600 text-sm font-medium px-3 py-1 rounded-full mb-4">
                {product.category}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <div className="space-y-4 mt-6">
            <button
              onClick={()=>handleAddToCart(product)}
              className="cursor-pointer w-full bg-indigo-600 text-white text-lg font-semibold py-3 px-6 rounded-xl hover:bg-indigo-700 transition-all shadow-md"
            >
              🛒 Add to Cart
            </button>
            <button
              onClick={backHandle}
              className="cursor-pointer w-full bg-gray-200 text-gray-700 text-sm font-semibold py-2 px-4 rounded-xl hover:bg-gray-300 transition-all"
            >
              ← Back to Product List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
