import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SkeletonLoader from "../components/SkeletonLoader"
const CardDetails = () => {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const { mealId } = useParams();

  useEffect(() => {
    async function fetchMealDetails(id) {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        setMeal(response.data.meals?.[0] || null);
      } catch (error) {
        console.error('Error fetching meal:', error);
        setMeal(null);
      } finally {
        setLoading(false);
      }
    }

    if (mealId) {
      fetchMealDetails(mealId);
    }
  }, [mealId]);
  const ingredients = [];
  if (meal) {
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(
          <li
            key={i}
            className="bg-red-900 text-white px-3 py-1 rounded me-2 mb-2 inline-block dark:bg-red-700"
          >
            {measure} {ingredient}
          </li>
        );
      }
    }
  }
  const tags = meal?.strTags ? meal.strTags.split(',') : [];

  return (
    <div className="pl-[40px] sm:mr-2 p-5 min-h-screen my-5 transition-colors duration-300 text-white dark:text-gray-100 dark:bg-gray-100">

      {loading ? (
        <SkeletonLoader type="details" />
      ) : !meal ? (
        <div className="text-center mt-10 text-xl">
          Meal not found.
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Panel */}
          <div className="md:w-2/5">
            <img
              className="w-full rounded-lg shadow-lg"
              src={meal.strMealThumb}
              alt={meal.strMeal}
            />
            <h2 className="text-3xl font-bold mt-4">{meal.strMeal}</h2>
            <p className="mt-2">
              <strong>Category:</strong> {meal.strCategory}
            </p>
            <p>
              <strong>Area:</strong> {meal.strArea}
            </p>
          </div>

          {/* Right Panel */}
          <div className="md:w-3/5">
            <h3 className="text-2xl font-semibold mb-4">Instructions</h3>
            <p className="whitespace-pre-line mb-6">
              {meal.strInstructions}
            </p>

            <h3 className="text-xl font-semibold mb-2">Recipes:</h3>
            <ul className="flex flex-wrap p-0 m-0 list-none mb-6">{ingredients}</ul>

            <h3 className="text-xl font-semibold mb-2">Tags:</h3>
            <ul className="flex flex-wrap p-0 m-0 list-none gap-2">
              {tags.map((tag, idx) => (
                <li
                  key={idx}
                  className="bg-red-900 text-white px-3 py-1 rounded inline-block dark:bg-red-700"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="w-full ">   
              {meal.strYoutube && (
  <div className="mt-6">
    <h3 className="text-xl font-semibold mb-2">Watch on YouTube:</h3>
    <div className="aspect-w-16 aspect-h-9">
      <iframe
        className="w-full h-64 md:h-96 rounded"
        src={`https://www.youtube.com/embed/${meal.strYoutube.split('v=')[1]}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  </div>
)}
            </div>
            <div className='mt-3'>
              © 2025 All Rights Reserved.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardDetails;
