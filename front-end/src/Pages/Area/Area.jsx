import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {FaLaptopHouse } from 'react-icons/fa';
import CardInfo from '../../components/CartInfo';
import SkeletonLoader from '../../components/SkeletonLoader';

const Area = () => {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(false);

  const getArea = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        'https://www.themealdb.com/api/json/v1/1/list.php?a=list'
      );
      setAreas(response.data.meals || []);
    } catch (error) {
      console.error('Error fetching areas:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getArea();
  }, []);

  return (
    <div className="p-5 min-h-screen">
      {loading ? (
        <SkeletonLoader type='cardArea' count={16}/>
      ) : areas.length > 0 ? (
        <div className="flex flex-wrap mx-2">
          {areas.map((ele, index) => (
            <CardInfo key={ele.strArea || index} ele={ele} index={index} Icon={FaLaptopHouse} type="area"/>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-screen w-full">
          <div className="text-center text-gray-500 text-xl">
            No areas found.
          </div>
        </div>
      )}
    </div>
  );
};

export default Area;
