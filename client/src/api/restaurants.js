import { api } from "./api";

export const getRestaurants = async () => {
  const res = await api.get("/restaurants");
  return res.data;
};
