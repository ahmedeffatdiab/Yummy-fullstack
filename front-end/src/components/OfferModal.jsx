// components/OfferModal.jsx
import React from "react";

const OfferModal = ({ formData, setFormData, onClose, onSave, isEditing, isSaveDisabled }) => (
  <div className="fixed inset-0 flex items-center justify-center bg-gray-950 bg-opacity-80 z-10">
    <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {isEditing ? "Edit Offer" : "Create New Offer"}
      </h2>

      <div className="space-y-4">
        {["duration", "price", "discount", "description"].map((field) => (
          <div key={field}>
            <label className="block text-sm font-medium text-gray-800 capitalize">
              {field}
            </label>
            {field !== "description" ? (
              <input
                type={field === "price" ? "number" : "text"}
                value={formData[field]}
                onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                className="w-full mt-1 p-2 border rounded-md text-gray-800"
              />
            ) : (
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full mt-1 p-2 border rounded-md text-gray-800"
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end space-x-4 mt-6">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
        <button
          onClick={onSave}
          disabled={isSaveDisabled}
          className={`px-4 py-2 rounded text-white ${
            isSaveDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          Save
        </button>
      </div>
    </div>
  </div>
);

export default OfferModal;
