import React, { useEffect, useState } from 'react';
import Card from '../../components/Card';
import axios from 'axios';
import SkeletonLoader from '../../components/SkeletonLoader';

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getCategory() {
    setLoading(true);
    try {
      const response = await axios.get(
        'https://www.themealdb.com/api/json/v1/1/categories.php'
      );
      setCategories(response.data.categories || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <div className="p-5 min-h-screen">
      {loading ? (
        <SkeletonLoader type="card" count={8} />
      ) : categories.length > 0 ? (
        <div className="flex flex-wrap -mx-2">
          {categories.map((ele, index) => (
              <Card key={ele.idCategory || index} ele={ele} index={index} type="category"  />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-screen w-full">
          <div className="text-center text-gray-500 text-xl">
            No categories found.
          </div>
        </div>
      )}
    </div>
  );
};

export default Category;
