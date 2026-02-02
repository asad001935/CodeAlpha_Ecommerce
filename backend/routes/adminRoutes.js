const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const Product = require("../models/Product");

router.post("/",verifyToken, async (req, res) => {
//   const userId = req.user.userId;
  const { title, description, price, image, category } = req.body;
  try {
    if (!title || !description || !price) {
      return res
        .status(400)
        .json({ message: "Title, Description and Price  are mandatory" });
    }
    const existingProduct = await Product.findOne({
      $and: [{ title: title }, { description: description }],
    });
    if (existingProduct) {
      return res.status(400).json({ message: "Entered Product already exists" });
    }
    const newProduct = new Product({
      title,
      description,
      price,
      image,
      category
    });
    const savedProduct = await newProduct.save();
    console.log("Product has been saved successfully ", savedProduct);
    return res.status(200).json({ message: "Product saved successfully" });
  } catch (err) {
    console.log("Error in adding Product: ", err);
    return res
      .status(400)
      .json({ message: "Error during adding Product. Try again!" });
  }
});

router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Product deleted successfully." });
  } catch (err) {
    console.log("Error in deleting Product: ", err);
    res.status(400).json("Error in deleting product. Try again");
  }
});

router.put("/:id", verifyToken, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(400).json("Product does not exist");
    }
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    console.log("Product updated successfully");
    res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
  } catch (err) {
    console.log("Error in editing Product: ", err);
    res.status(400).json("Error in editing Product. Try again");
  }
});

module.exports = router;