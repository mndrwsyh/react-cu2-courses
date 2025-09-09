import axios from "axios";

const API_URL = "http://localhost:5123/";
/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/

export async function fetchCourses(search, category, difficulty, price, sort) {
  const response = await axios.get(
    API_URL +
      "courses?search=" +
      search +
      (category === "allCat" ? "" : "&category=" + category) +
      (difficulty === "allDiff" ? "" : "&difficulty=" + difficulty) +
      (price === "allPrice" ? "" : "&price=" + price) +
      (sort === "allCat" ? "" : "&sort=" + sort)
  );
  return response.data;
}
export async function fetchCategories(categories) {
  const response = await axios.get(API_URL + "categories");
  return response.data;
}
export async function fetchDifficulties(difficulties) {
  const response = await axios.get(API_URL + "difficulties");
  return response.data;
}
export async function fetchPrices(prices) {
  const response = await axios.get(API_URL + "prices");
  return response.data;
}
