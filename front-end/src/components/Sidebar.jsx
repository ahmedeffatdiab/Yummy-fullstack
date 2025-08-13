import React, { useContext, useState } from "react";
import {
  FaBars,
  FaGlobe,
  FaShareAlt,
  FaFacebook,
  FaTwitter,
  FaTimes,
} from "react-icons/fa";

import { Link, useNavigate, } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
 const handleLogout = () => {
    logout(() => navigate("/login")); 
  };
  return (
    <div className="fixed top-0 left-0 h-screen w-[300px] z-50 pointer-events-none">
      <div
        className={`fixed top-0 left-0 h-full w-[250px] bg-black flex flex-col justify-between py-7 z-10 transition-transform duration-500 pointer-events-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="flex flex-col mx-9">
          <Link to="/search" className="text-white py-2 hover:text-gray-500">
            Search
          </Link>
          <Link to="/category" className="text-white py-2 hover:text-gray-500">
            Category
          </Link>
          <Link to="/area" className="text-white py-2 hover:text-gray-500">
            Area
          </Link>
          <Link to="/ingredient" className="text-white py-2 hover:text-gray-500">
            Ingredient
          </Link>
          <Link to="/subscription" className="text-white py-2 hover:text-gray-500">
            subscription
          </Link>
          {user?.isAdmin &&(
            <Link to="/adminDashboard" className="text-white py-2 hover:text-gray-500">
            Dashboard
          </Link>
          )}
      
          {!user?
          <>
            <Link to="/login" className="text-white py-2 hover:text-gray-500 ">
              Login
            </Link>
            <Link to="/register" className="text-white py-2 hover:text-gray-500">
              register
            </Link>
          </>
          :
            <button onClick={handleLogout} className="text-white text-left py-2 cursor-pointer hover:text-gray-500">
              Logout
            </button>
          }
          
        </nav>

        {/* Footer */}
        <div className="mx-9 mb-4">
          <div className="flex flex-row items-center space-x-2">
            <FaFacebook className="text-white" />
            <FaTwitter className="text-white" />
            <FaGlobe className="text-white" />
          </div>
          <div className="text-white text-sm mt-2">
            &copy; 2019 All Rights Reserved.
          </div>
        </div>
      </div>
      <div
        className={`fixed top-0 left-0 h-full w-[50px] bg-red-500 flex flex-col items-center justify-around z-20 transition-all duration-500 pointer-events-auto`}
        style={{ left: isOpen ? "250px" : "0px" }}
      >
        <img src="/logo.png" alt="Logo" className="w-12 h-12" />

        <div>
          {!isOpen ? (
            <FaBars
              className="text-3xl text-white cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          ) : (
            <FaTimes
              className="text-3xl text-white cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          )}
        </div>
        <div className="flex flex-col items-center">
          <FaGlobe className="text-xl text-white my-3" />
          <FaShareAlt className="text-xl text-white my-3" />
        </div>
      </div>
    </div>
  );
}
