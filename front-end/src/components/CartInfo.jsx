import React from 'react';
import { Link } from 'react-router-dom';

const CardInfo = ({ ele, index, type, Icon }) => {
  let value = '';
  if (type === 'category') value = ele.strCategory;
  else if (type === 'area') value = ele.strArea;
  else if (type === 'integredent') value = ele.strIngredient;
  const iconClass = 'text-red-400 mb-2 mx-auto text-7xl';
  const description = ele.strDescription
    ? ele.strDescription.split(" ").slice(0, 20).join(" ") + "..."
    : null;
  return (
    <div key={index} className="w-full sm:w-1/2 md:w-1/4 px-2 mb-4 ">
      <Link to={`/${type}/${value}`}>
        <div className="text-white p-4 rounded shadow group transition-transform cursor-pointer text-center border border-transparent hover:border-white">
          {Icon && <Icon className={iconClass} />}
          <h6 className="text-blue-300 text-3xl font-bold">
            {value}
          </h6>
          {description && (
            <p className="mt-2 text-sm text-white">
              {description}
            </p>
          )}
        </div>
      </Link>
    </div>
  );
};
export default CardInfo;
