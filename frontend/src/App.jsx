import { useState, useEffect } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/Login';
import Register from './components/Register';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import EditProductForm from './components/EditProductForm';
import HomePage from './components/HomePage';
import Navbar from './components/Navbar';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); 
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <>
    
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/login' element={<Login onLogin={handleLogin}/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/product-form' element={<ProductForm/>}/>
          <Route path='/product-list' element={<ProductList/>}/>
          <Route path='/edit-product/:id' element={<EditProductForm/>}/>
          <Route path='/product-detail/:id' element={<ProductDetail/>}/>
          <Route path='/cart' element={<Cart/>}/>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
