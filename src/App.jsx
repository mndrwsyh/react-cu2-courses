import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/
import {
  fetchCourses,
  fetchCategories,
  fetchDifficulties,
  fetchPrices,
} from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [prices, setPrices] = useState([]);

  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */

  useEffect(() => {
    fetchCourses(search, category, difficulty, price, sort)
      .then((data) => {
        setCourses(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [search, category, difficulty, price, sort]);

  useEffect(() => {
    fetchCategories()
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    fetchDifficulties()
      .then((data) => {
        setDifficulties(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    fetchPrices()
      .then((data) => {
        setPrices(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="allCat">All Categories</option>
          {categories.map((c, i) => (
            <option key={i} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="allDiff">All Difficulties</option>
          {difficulties.map((d, i) => (
            <option key={i} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select value={price} onChange={(e) => setPrice(e.target.value)}>
          <option value="allPrice">All Prices</option>
          {prices.map((p, i) => (
            <option key={i} value={p}>
              {p}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="none">No Sorting</option>
          <option value="title">Sort by Title</option>
          <option value="difficulty">Sort by Difficulty</option>
        </select>
      </div>

      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}

      {courses.length === 0 ? (
        <h1>No courses found.</h1>
      ) : (
        <>
          <div className="card-container">
            {courses.map((c, i) => (
              <div key={i} className="card">
                <p className="card-category">{c.category}</p>
                <p className="card-title" style={{ fontWeight: "bold" }}>
                  {c.title}
                </p>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <p className="card-difficulty">Difficulty: {c.difficulty}</p>
                  <p className="card-price">Price: {c.price}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
