import React, { useEffect, useState } from "react";
import { Tag, FileText, DollarSign, List } from "lucide-react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const config = token
      ? {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      : {};

    axios
      .get("http://localhost:5000/api/products", config)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching data: ", err));
  }, [token]);

  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handleImageError = (id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: false }));
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        console.error("Delete failed:", err);
      }
    }
  };

  const handleProductDesc = (id) => {
    navigate(`/product-detail/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/edit-product/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-white py-12 px-6">
      <div className="mt-10 flex flex-row justify-around flex-wrap items-center">
        <h1 className="text-4xl font-bold text-center mb-10 text-gray-800 tracking-tight">
          Available Products
        </h1>

        {isAdmin && (
          <Link
            to="/product-form"
            className="flex items-center justify-center gap-2 px-5 py-2.5 mb-10 text-white bg-gradient-to-r from-indigo-700 to-purple-700 rounded-xl shadow-md hover:shadow-xl hover:from-indigo-800 hover:to-purple-800 transition-all duration-300 transform hover:scale-105"
          >
            <span className="text-xl">➕</span>
            <span className="font-semibold">Add New Product</span>
          </Link>
        )}
      </div>

      {products.length === 0 ? (
        <p className="text-center text-blue-700 font-bold text-4xl">No product yet</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white border border-gray-300 transition duration-300 transform hover:scale-103 hover:shadow-2xl rounded-2xl shadow-lg overflow-hidden flex flex-col"
            >
              {product.image && loadedImages[product._id] !== false && (
                <img
                  src={product.image}
                  alt={product.title}
                  onLoad={() => handleImageLoad(product._id)}
                  onError={() => handleImageError(product._id)}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                    <Tag className="w-5 h-5 mr-2 text-blue-600" />
                    {product.title}
                  </h2>

                  <p className="text-gray-600 mt-2 flex items-start text-sm">
                    <FileText className="w-4 h-4 mr-2 mt-0.5 text-gray-500" />
                    {product.description}
                  </p>

                  <p className="mt-2 flex items-center text-sm text-gray-700">
                    <DollarSign className="w-4 h-4 mr-2 text-green-600" />
                    {product.price}
                  </p>

                  <p className="mt-2 flex items-center text-sm text-gray-700">
                    <List className="w-4 h-4 mr-2 text-indigo-500" />
                    {product.category}
                  </p>

                  

                  {isAdmin ? (
                    <div className="flex items-center justify-between mt-6 space-x-4">
                      <button
                        onClick={() => handleEdit(product._id)}
                        className="w-full shadow-2xl py-2 px-4 rounded-xl hover:text-black font-semibold bg-emerald-200 cursor-pointer hover:bg-white/40 backdrop-blur-lg text-white transition-all duration-300 hover:scale-105 hover:shadow-lg border border-white/30"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="w-full py-2 px-4 rounded-xl font-semibold cursor-pointer bg-gradient-to-r from-rose-500 to-red-500 hover:from-red-600 hover:to-rose-600 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg border border-white/20"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  ) : (
                    <div className="btn mt-5">
                    <button
                      onClick={() => handleProductDesc(product._id)}
                      className="w-full text-black shadow-2xl py-2 px-4 rounded-xl font-semibold bg-emerald-200 cursor-pointer hover:bg-emerald-400 backdrop-blur-lg transition-all duration-300 hover:scale-105 hover:shadow-lg border border-white/30"
                    >
                      View details
                    </button>
                  </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
