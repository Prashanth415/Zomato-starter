import React from "react";

export default function RestaurantCard({ restaurant }) {
  const colors = [
    "from-blue-400 to-indigo-500",
    "from-purple-400 to-pink-500",
    "from-green-400 to-teal-500",
    "from-orange-400 to-red-500",
  ];

  const colorIndex =
    restaurant._id && typeof restaurant._id === "string"
      ? restaurant._id.charCodeAt(0) % colors.length
      : 0;

  return (
    <div className="group relative rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-300 cursor-pointer">
      <div
        className={`absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-50 bg-gradient-to-br ${colors[colorIndex]} transition-opacity duration-300`}
      ></div>

      <div className="relative p-4">
        <div className="h-40 w-full mb-3 overflow-hidden rounded-xl">
          <img
            src={restaurant.image || "https://placehold.co/300x200"}
            alt={restaurant.name}
            loading="lazy"
            className="w-full h-full object-cover transform hover:scale-105 transition duration-300"
          />
        </div>

        <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
          {restaurant.name}
        </h3>
        <p className="text-gray-600">{restaurant.cuisine}</p>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
            ⭐ {restaurant.rating}
          </span>
          {restaurant.location && (
            <span className="text-gray-500 text-sm">{restaurant.location}</span>
          )}
        </div>
      </div>
    </div>
  );
}
