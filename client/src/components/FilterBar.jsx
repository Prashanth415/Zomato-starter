import React from "react";

export default function FilterBar({ location, onLocation, locations }) {
  return (
    <div className="mb-4 flex gap-4">
      <select
        value={location}
        onChange={(e) => onLocation(e.target.value)}
        className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {locations.map((loc, index) => (
          <option key={`${loc}-${index}`} value={loc}>
            {loc}
          </option>
        ))}
      </select>
    </div>
  );
}
