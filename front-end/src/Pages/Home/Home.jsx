import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import Card from "../../components/Card";
import { FaSpinner } from "react-icons/fa";

const Home = () => {
  const params = useParams();
  const location = useLocation();

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  const path = location.pathname.split("/")[1]?.toLowerCase() || "";
  const value = Object.values(params)[0];

  useEffect(() => {
    let apiUrl = "";

    if (!path) {
      apiUrl = "https://www.themealdb.com/api/json/v1/1/search.php?f=a";
    } else if (path === "category" && value) {
      apiUrl = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${value}`;
    } else if (path === "area" && value) {
      apiUrl = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${value}`;
    } else if (path === "integredent" && value) {
      apiUrl = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${value}`;
    } else if (path === "static-search") {
      apiUrl = "https://www.themealdb.com/api/json/v1/1/search.php?f=a";
    }
    if (
      (path === "category" || path === "area" || path === "ingredient") &&
      !value
    ) {
      setMeals([]);
      return;
    }

    const fetchMeals = async () => {
      setLoading(true);
      try {
        const response = await axios.get(apiUrl);
        setMeals(response.data.meals || []);
      } catch (error) {
        console.error("Error fetching meals:", error);
        setMeals([]);
      } finally {
        setLoading(false);
      }
    };

    if (apiUrl) {
      fetchMeals();
    }
  }, [path, value]);

  if (
    (path === "category" || path === "area" || path === "ingredient") &&
    !value
  ) {
    return (
      <div className="text-center mt-10 text-red-500">
        Please select a valid {path}.
      </div>
    );
  }

  return (
    <div className="p-5">
      {loading ? (
        <div className="flex justify-center items-center h-screen w-full">
          <FaSpinner className="animate-spin text-white text-7xl duration-3000" />
        </div>
      ) : meals.length > 0 ? (
        <div className="flex flex-wrap -mx-2">
          {meals.map((ele, index) => (
            <Card key={ele.idMeal || index} ele={ele} index={index} />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-screen w-full">
          <div className="text-center text-gray-500 text-xl">No meals found.</div>
        </div>
      )}
    </div>
  );
};

export default Home;
