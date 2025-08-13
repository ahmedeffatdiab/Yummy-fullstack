import React, { useEffect, useState } from "react";
import {
  getAllOffers,
  createOffer,
  updateOffer,
  deleteOffer,
} from "../../components/offerService";
import { isDataChanged } from "../../components/utils";
import OfferTable from "../../components/OfferTable";
import OfferModal from "../../components/OfferModal";

const defaultForm = {
  _id: "",
  duration: "",
  price: "",
  discount: "",
  description: "",
};

const AdminDashboard = () => {
  const [offers, setOffers] = useState([]);
  const [formData, setFormData] = useState(defaultForm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [originalData, setOriginalData] = useState(null);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const response = await getAllOffers();
      setOffers(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setOriginalData(item);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      const res = await deleteOffer(id);
      if (res.data.message === "Offer deleted successfully.") {
        fetchOffers();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const openCreateModal = () => {
    setFormData(defaultForm);
    setOriginalData(null);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const saveChanges = async () => {
    try {
      const dataToSend = {
        duration: formData.duration,
        price: Number(formData.price),
        discount: String(formData.discount),
        description: formData.description,
      };

      const response = isEditing
        ? await updateOffer(formData._id, dataToSend)
        : await createOffer(dataToSend);

      const successMsg = isEditing
        ? "Offer updated successfully."
        : "Offer created successfully.";

      if (response.data.message === successMsg) {
        setIsModalOpen(false);
        fetchOffers();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pl-[40px] sm:mr-2 p-5 min-h-screen my-5 text-white">
      <div className="overflow-x-auto w-full">
        <OfferTable data={offers} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <button
        onClick={openCreateModal}
        className="bg-blue-600 my-3 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow transition duration-200"
      >
        Create Subscription
      </button>

      {isModalOpen && (
        <OfferModal
          formData={formData}
          setFormData={setFormData}
          onClose={() => setIsModalOpen(false)}
          onSave={saveChanges}
          isEditing={isEditing}
          isSaveDisabled={!isDataChanged(originalData, formData)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
