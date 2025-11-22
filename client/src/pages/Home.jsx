import React, { useState } from "react";
import FilterBar from "../components/FilterBar";
import RestaurantList from "../components/RestaurantList";

// Sample restaurant data
const sampleRestaurants = [
  {
    _id: "1",
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.5,
    location: "New York",
    image: "",
  },
  {
    _id: "2",
    name: "Sushi World",
    cuisine: "Japanese",
    rating: 4.8,
    location: "San Francisco",
    image: "",
  },
  {
    _id: "3",
    name: "Curry Corner",
    cuisine: "Indian",
    rating: 4.2,
    location: "New York",
    image: "",
  },
  {
    _id: "4",
    name: "Burger Hub",
    cuisine: "American",
    rating: 4.0,
    location: "Chicago",
    image: "",
  },
];

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState("");
  const locations = [...new Set(sampleRestaurants.map((r) => r.location))]; // unique locations

  // Filter restaurants by selected location
  const filteredRestaurants =
    selectedLocation === ""
      ? sampleRestaurants
      : sampleRestaurants.filter((r) => r.location === selectedLocation);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Restaurants</h1>
      <FilterBar
        location={selectedLocation}
        onLocation={setSelectedLocation}
        locations={locations}
      />
      <RestaurantList restaurants={filteredRestaurants} />
    </div>
  );
}
