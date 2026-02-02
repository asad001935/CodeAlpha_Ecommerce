const express = require('express');
const router = express.Router();
const User = require('../models/User')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')


const createToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
      role: user.role, // include role in token
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};


const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);


router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Email not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Wrong password" });
    }

    const token = createToken(user);
    res.status(200).json({
      message: "Logged in successfully",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role, 
      }
    });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error during login" });
  }
});

router.post('/register', async(req,res)=>{
    const {username, email, password, role} = req.body;
    console.log({ username, email, password });

    try{
        if(!username || !email || !password){
            return res.status(400).json({message: "All fields are mandatory."});
        }
        if(!isValidEmail(email)){
            return res.status(400).json({message: "Wrong email address. Try again"});
        }
        if(password.length < 4){
            return res.status(400).json({message: "Minimum password length should be 4"});
        }
        if(username.length < 6){
            return res.status(400).json({message: "Username must be at least 6 characters"});
        }
        const existingUser = await User.findOne({
            $or: [{email:email}, {username: username}]
        });
        if(existingUser){
            return res.status(409).json({
                message: existingUser.email === email
                ? "Email already exists. Login please"
                : "Username already exists. Try another one."
            })
        }
        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser =new User({
            username,
            email,
            password: hashedPassword,
            role: role || "user",
        });
        const savedUser = await newUser.save();
        console.log("Registered successfully. SignedUp user: ", savedUser);
        res.status(200).json({message: "Registered successfully"});
    }catch(err){
        console.log("Registration error: " ,err);
        return res.status(400).json("Failed to register. Try again");
    }
});
module.exports = router;