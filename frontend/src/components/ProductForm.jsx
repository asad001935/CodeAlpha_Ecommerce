import React, { useState } from "react";
import { Tag, FileText, DollarSign, ImageIcon, List } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProductForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const token = localStorage.getItem('token');
  const productData = {
        title,
        description,
        price,
        image,
        category,
      }
if (!isAdmin) {
  return (
    <div className="min-h-screen flex items-center justify-center text-red-600 text-xl">
      Unauthorized: You are not allowed to add products.
    </div>
  );
}

  const handleSubmit = (e) => {
    e.preventDefault();
    
    axios
      .post("http://localhost:5000/api/admin/products", productData, {
        headers:{
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => {
        console.log("Book added successfully. ", res.data);
        alert("Book added successfully");
        navigate("/product-list");
      })
      .catch((err) => {
        if (err.response && err.response.data && err.response.data.message) {
          alert(err.response.data.message);
        } else {
          console.error("Cannot add book. Try again");
        }
      });
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-slate-200 to-white px-6 py-12">
      <div className="w-full max-w-2xl bg-white border border-gray-300 rounded-3xl shadow-2xl p-10">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-10 tracking-tight">
          Add New Product
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Title */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="title"
            >
              Title
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <Tag className="mr-3 text-gray-500" />
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                placeholder="Enter product title"
                className="w-full bg-transparent focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="description"
            >
              Description
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <FileText className="mr-3 text-gray-500" />
              <input
                type="text"
                id="description"
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                placeholder="Enter product description"
                className="w-full bg-transparent focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Price */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="price"
            >
              Price
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <DollarSign className="mr-3 text-gray-500" />
              <input
                type="text"
                id="price"
                value={price}
                onChange={(e)=>setPrice(e.target.value)}
                placeholder="Enter price"
                className="w-full bg-transparent focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Image */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="image"
            >
              Image URL
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <ImageIcon className="mr-3 text-gray-500" />
              <input
                type="text"
                id="image"
                value={image}
                onChange={(e)=>setImage(e.target.value)}
                placeholder="Enter image URL"
                className="w-full bg-transparent focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="category"
            >
              Category
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <List className="mr-3 text-gray-500" />
              <input
                type="text"
                id="category"
                value={category}
                onChange={(e)=>setCategory(e.target.value)}
                placeholder="Enter category (optional)"
                className="w-full bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 cursor-pointer hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg"
            >
              Submit Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default ProductForm;
