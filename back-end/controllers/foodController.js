import foodModel from "../models/foodModel.js";
import fs from "fs";

// Add food item
const addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const image = req.file?.filename;

    if (!name || !description || !price || !category || !image) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newFood = new foodModel({
      name:req.body.name,
      description: req.body.description,
      price:req.body.price,
      category:req.body.category,
      image:image
    });

    await newFood.save();

    res.status(201).json({ success: true, message: "Food item added successfully" });
  } catch (error) {
    console.error("Error adding food item:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get food list
const getFoodList = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.status(200).json({ success: true, data: foods });
  } catch (error) {
    console.error("Error getting food list:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Remove food item
const removeFood = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ success: false, message: "ID is required" });
    }

    const food = await foodModel.findById(req.body.id);
    if (!food) {
      return res.status(404).json({ success: false, message: "Food item not found" });
    }

    // Delete image file
    const imagePath = `uploads/${food.image}`;
    fs.unlink(imagePath, (err) => {
      if (err) console.warn("Failed to delete image:", err.message);
    });

    // Delete food document
    await foodModel.findByIdAndDelete(req.body.id);

    res.status(200).json({ success: true, message: "Food item removed" });
  } catch (error) {
    console.error("Error removing food item:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export { addFood, getFoodList, removeFood };
