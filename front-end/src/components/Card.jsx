import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const CardList = ({ ele, index, type }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  if (!ele) return null;

  // Determine the value to be used in URL
  let value = '';
  if (type === 'category') value = ele.strCategory;
  else if (type === 'area') value = ele.strArea;
  else if (type === 'ingredient') value = ele.strIngredient;
  else if (type === 'details') value = ele.idMeal;

  // Select the appropriate image
  const image =
    ele.strMealThumb ||
    ele.strCategoryThumb ||
    ele.strAreaThumb ||
    ele.strIngredientThumb ||
    '';

  // Build the correct link path
  let linkPath = '/';

  if (type === 'details') {
    if (currentPath === '/') {
      // Home route
      linkPath = `/home/${value}`;
    } else if (currentPath.startsWith('/category/')) {
      const categoryName = currentPath.split('/')[2];
      linkPath = `/category/${categoryName}/details/${value}`;
    } else if (currentPath.startsWith('/area/')) {
      const areaName = currentPath.split('/')[2];
      linkPath = `/area/${areaName}/details/${value}`;
    } else if (currentPath.startsWith('/integredent/')) {
      const ingName = currentPath.split('/')[2];
      linkPath = `/integredent/${ingName}/details/${value}`;
    } else if (currentPath.startsWith('/search')) {
      linkPath = `/search/${value}`;
    } else {
      // Fallback
      linkPath = `/home/${value}`;
    }
  } else {
    // For category, area, ingredient types
    linkPath = `/${type}/${value}`;
  }

  return (
    // <div key={index} className="w-full md:w-1/4 px-2 mb-4">
    //   <Link to={linkPath}>
    //     <div className="text-white p-4 rounded shadow group transition-transform cursor-pointer hover:scale-105">
    //       <div className="relative overflow-hidden">
    //         {image ? (
    //           <img src={image} alt={value} className="w-full h-auto" />
    //         ) : (
    //           <div className="w-full h-40 bg-gray-300 flex items-center justify-center">
    //             <span className="text-gray-600">No image available</span>
    //           </div>
    //         )}
    //         <div className="absolute inset-0 transition-all duration-400 top-full group-hover:top-0 bg-gray-50 opacity-70">
    //           <div className="h-full w-full flex items-start justify-center">
    //             <div className="flex items-center justify-center h-full w-full py-2">
    //               <div className="text-center p-4">
    //                 <p className="text-red-900 text-xl font-bold">
    //                   {ele.strMeal || ele.strCategory || ele.strArea}
    //                 </p>
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </Link>
    // </div>
    <div key={index} className="w-full md:w-1/4 px-2 mb-4">
  <Link to={linkPath}>
    <div className="text-white p-4 rounded shadow group transition-transform cursor-pointer hover:scale-105">
      <div className="relative overflow-hidden">
        {image ? (
          <img src={image} alt={value} className="w-full h-auto" />
        ) : (
          <div className="w-full h-40 bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600">No image available</span>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-80 transition-all duration-300 flex items-center justify-center">
          <p className="text-red-900 text-xl font-bold text-center p-4">
            {ele.strMeal || ele.strCategory || ele.strArea}
          </p>
        </div>
      </div>
    </div>
  </Link>
</div>

  );
};

export default CardList;
