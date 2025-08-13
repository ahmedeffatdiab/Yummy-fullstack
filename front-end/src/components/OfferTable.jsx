// components/OfferTable.jsx
import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const OfferTable = ({ data, onEdit, onDelete }) => (
  <table className="min-w-full divide-y divide-gray-200 border border-gray-300 shadow rounded-lg">
    <thead className="bg-gray-100">
      <tr>
        <th className="px-4 py-2 text-left text-sm font-bold text-gray-700">Duration</th>
        <th className="px-4 py-2 text-left text-sm font-bold text-gray-700">Price ($)</th>
        <th className="px-4 py-2 text-left text-sm font-bold text-gray-700">Discount</th>
        <th className="px-4 py-2 text-left text-sm font-bold text-gray-700">Description</th>
        <th className="px-4 py-2 text-left text-sm font-bold text-gray-700">Actions</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-200 text-sm bg-dark">
      {data.map((item) => (
        <tr className="text-gray-800 bg-gray-50" key={item._id}>
          <td className="px-4 py-2">{item.duration}</td>
          <td className="px-4 py-2">{item.price}</td>
          <td className="px-4 py-2">{item.discount}</td>
          <td className="px-4 py-2">{item.description}</td>
          <td className="px-4 py-2 space-x-2">
            <button onClick={() => onEdit(item)} className="text-blue-600 hover:underline">
              <FaEdit className="text-2xl" />
            </button>
            <button onClick={() => onDelete(item._id)} className="text-red-600 hover:underline">
              <FaTrash className="text-2xl" />
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default OfferTable;
