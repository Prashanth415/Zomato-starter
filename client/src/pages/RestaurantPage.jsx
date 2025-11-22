import React from "react";
import { useParams } from "react-router-dom";


export default function RestaurantPage() {
const { id } = useParams();


return (
<div className="p-4">
<h1 className="text-xl font-bold">Restaurant: {id}</h1>
<p>More details coming soon...</p>
</div>
);
}