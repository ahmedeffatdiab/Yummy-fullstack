// components/offerService.js
import axios from "axios";
import BASE_URL from "../../config"; 

const API_URL = `${BASE_URL}/api/offer`; 

const headers = () => ({
  "Content-Type": "application/json",
  authorization: `Bearer ${localStorage.getItem("userToken")}`,
});

export const getAllOffers = () =>
  axios.get(`${API_URL}/getAllOffers`, { headers: headers() });

export const createOffer = (data) =>
  axios.post(`${API_URL}/createOffer`, data, { headers: headers() });

export const updateOffer = (id, data) =>
  axios.put(`${API_URL}/update/${id}`, data, { headers: headers() });

export const deleteOffer = (id) =>
  axios.delete(`${API_URL}/delete/${id}`, { headers: headers() });
