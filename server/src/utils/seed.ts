import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";

// 🔥 Important: Load .env from the project root
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

import Restaurant from "../models/Restaurant";

const sampleRestaurants = [
  {
    name: "Meghana Foods",
    description: "Famous for biryani",
    cuisine: "Indian",
    image: "https://source.unsplash.com/800x600/?biryani",
    rating: 4.5,
    location: "Bangalore",
  },
  {
    name: "Empire Restaurant",
    description: "Best for grilled chicken",
    cuisine: "Arabian",
    image: "https://source.unsplash.com/800x600/?grilled-chicken",
    rating: 4.2,
    location: "Bangalore",
  },
  {
    name: "Truffles",
    description: "Burgers, Pasta, Steaks",
    cuisine: "Continental",
    image: "https://source.unsplash.com/800x600/?burger",
    rating: 4.3,
    location: "Bangalore",
  },
];

const seed = async () => {
  try {
    console.log("MONGO_URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI || "");
    console.log("Connected to MongoDB!");

    await Restaurant.deleteMany({});
    await Restaurant.insertMany(sampleRestaurants);

    console.log("Seed data added!");
    process.exit();
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

seed();
