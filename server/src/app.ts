import express from "express";
import cors from "cors";
import restaurantRoutes from "./routes/restaurant.routes";

const app = express();

app.use(cors());
app.use(express.json());

// ⭐ Correct mount path
app.use("/api/restaurants", restaurantRoutes);

export default app;
