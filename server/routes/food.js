import express from 'express';
import FoodItem from '../models/FoodItem.js';

const router = express.Router();

// Get all food items
router.get('/', async (req, res) => {
  try {
    const items = await FoodItem.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Add a new food item
router.post('/', async (req, res) => {
  try {
    const { name, description, price, image, category } = req.body;
    const newItem = new FoodItem({ name, description, price, image, category });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;
