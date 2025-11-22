import { Request, Response } from "express";
import Restaurant from "../models/Restaurant";

// GET all restaurants
export const getRestaurants = async (req: Request, res: Response) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch restaurants" });
  }
};

// GET restaurant by ID
export const getRestaurantById = async (req: Request, res: Response) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Not found" });
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch restaurant" });
  }
};

// SEARCH restaurants
export const searchRestaurants = async (req: Request, res: Response) => {
  try {
    const q = req.query.q?.toString() || "";
    const restaurants = await Restaurant.find({
      name: { $regex: q, $options: "i" },
    });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: "Search failed" });
  }
};
