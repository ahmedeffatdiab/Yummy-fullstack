import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaBowlFood, FaSpinner } from 'react-icons/fa6';
import CardInfo from '../../components/CartInfo';
import SkeletonLoader from '../../components/SkeletonLoader';
const Ingredient = () => {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(false);
  async function getIngredients() {
    setLoading(true);
    try {
      const response = await axios.get(
        'https://www.themealdb.com/api/json/v1/1/list.php?i=list'
      );
      setIngredients(response.data.meals || []);
    } catch (error) {
      console.error('Error fetching ingredients:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getIngredients();
  }, []);

  return (
    <div className="p-5 mt-2 min-h-screen">
      {loading ? (
        <SkeletonLoader type="cardInfo" count={12} />
      ) : ingredients.length > 0 ? (
        <div className="flex flex-wrap mx-2">
          {ingredients.map((ele, index) => (
            <CardInfo key={ele.idIngredient || index} ele={ele} index={index} Icon={FaBowlFood} type="integredent" />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-screen w-full">
          <div className="text-center text-gray-500 text-xl">
            No ingredients found.
          </div>
        </div>
      )}
    </div>
  );
};

export default Ingredient;
