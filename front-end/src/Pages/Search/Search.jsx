import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Card from "../../components/Card";
import SkeletonLoader from '../../components/SkeletonLoader';

const Search = () => {
  let [meals,setMeals]=useState([])
  let [loading,setLoading]=useState(false)
  async function SearchByName(value){
    setLoading(true);
    try{
      let response=await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`);
      console.log(response.data.meals);
      setMeals(response.data.meals || [])
    }catch(err){
      console.log(err);
      setMeals([])
    }finally{
      setLoading(false);
    }
    
  }
  async function SearchByFirstLitter(char){
    setLoading(true);
    try{
      let response=await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?f=${char}`);
      setMeals(response.data.meals || [])
    }catch(err){
      console.log(err);
      setMeals([])
    }finally{
      setLoading(false);
    }
    
  }
  useEffect(() => {
    SearchByFirstLitter('c');
  }, []);

  return (
    <>
      <div className='pl-[40px] my-12 sm:mr-2 w-full flex justify-between sm:container m-auto  items-center flex-wrap gap-3 md:gap-0'>
        <div className=' w-full md:w-[50%]'>
          <input onChange={(e)=>SearchByName(e.target.value)} type="text" placeholder='Search by name' className='w-[90%] m-auto p-2 text-white  border border-gray-300  rounded-sm' />
        </div>
        <div className=' w-full md:w-[50%]'>
          <input onChange={(e)=>SearchByFirstLitter(e.target.value)} type="text" placeholder='Search by first Litter' className='w-[90%] m-auto p-2 text-white  border border-gray-300  rounded-sm' />
        </div>
      </div>
      <div className='p-5  '>
        {loading?
          <SkeletonLoader type='card' count={12}/>
        : Array.isArray(meals) && meals.length > 0 ? 
          <div className='flex flex-wrap mx-2'>
            {meals.map((ele,index)=>(
            <Card ele={ele} index={index} type="details" key={ele.idMeal || index} />
            ))}
          </div>
        :
        <div className="flex justify-center items-center h-screen w-full">
          <div className="text-center text-white text-xl">
            No Meals found.
          </div>
        </div>
        }
      </div>
    </>
  );
};

export default Search;
