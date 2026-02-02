const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const verifyToken = require('./middleware/authMiddleware').verifyToken;
const isAdmin = require('./middleware/authMiddleware').isAdmin;
const adminRoutes = require('./routes/adminRoutes')
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const port = 5000;

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());


app.use('/api/auth', authRoutes); 
app.use('/api/products', productRoutes); 
app.use('/api/admin/products', verifyToken, isAdmin, adminRoutes);


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

app.listen(port, () => {
  console.log(`App is running on http://localhost:${port}`);
});
