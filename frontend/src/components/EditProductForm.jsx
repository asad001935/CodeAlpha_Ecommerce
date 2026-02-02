import React, { useState, useEffect } from "react";
import { Tag, FileText, DollarSign, ImageIcon, List } from "lucide-react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditProductForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
    const token = localStorage.getItem("token");
  const { id } = useParams();
  const navigate = useNavigate();


  const updatedProduct = {
        title,
        description,
        price,
        image,
        category,
      };
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/admin/products/${id}`, {
        headers:{
            Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        const { title, description, price, image, category } = res.data;
        setTitle(title);
        setDescription(description);
        setPrice(price);
        setImage(image);
        setCategory(category);
      })
      .catch((err) => {
        console.error("Failed to fetch product data", err);
      });
  }, [id]);

  useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await axios.get(`/api/products/${id}`);
      const data = res.data;

      setTitle(data.title);
      setDescription(data.description);
      setPrice(data.price);
      setImage(data.image);
      setCategory(data.category);
    } catch (err) {
      console.log(err);
    }
  };

  fetchProduct();
}, []);

  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:5000/api/admin/products/${id}`, updatedProduct,  {
        headers:{
            Authorization: `Bearer ${token}`,
        },
      } )
      .then((res) => {
        alert("Product updated successfully");
        navigate("/product-list");
      })
      .catch((err) => {
        console.error("Failed to update product", err);
        alert("Failed to update product");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-slate-200 to-white px-6 py-12">
      <div className="w-full max-w-2xl bg-white border border-gray-300 rounded-3xl shadow-2xl p-10">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-10 tracking-tight">
          Edit Product
        </h2>

        <form className="space-y-6" onSubmit={handleUpdate}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <Tag className="mr-3 text-gray-500" />
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter product title" className="w-full bg-transparent focus:outline-none" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <FileText className="mr-3 text-gray-500" />
              <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter product description" className="w-full bg-transparent focus:outline-none" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <DollarSign className="mr-3 text-gray-500" />
              <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Enter price" className="w-full bg-transparent focus:outline-none" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <ImageIcon className="mr-3 text-gray-500" />
              <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="Enter image URL" className="w-full bg-transparent focus:outline-none" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
              <List className="mr-3 text-gray-500" />
              <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Enter category (optional)" className="w-full bg-transparent focus:outline-none" />
            </div>
          </div>

          <div>
            <button type="submit" className="w-full bg-blue-600 cursor-pointer hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg">
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductForm;
