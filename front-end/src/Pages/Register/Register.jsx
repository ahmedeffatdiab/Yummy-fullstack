import axios from "axios";
import Joi from "joi";
import React, { useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import BASE_URL from "../../../config"; 
const Register = () => {
  let [loading, setLoading] = useState(false);
  let [errors, setErrors] = useState({});
  let [message, setMessage] = useState("");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const registerSchema = Joi.object({
    username: Joi.string().min(3).max(50).required().label("username"),
    email: Joi.string().pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/).required().label("email")
    .messages({
        "string.pattern.base": "Please enter a valid Gmail address (e.g., example@gmail.com)",
        "string.empty": "Email is required",
        "any.required": "Email is required"
    }),
    password: Joi.string().min(6).required().label("password"),
    confirmPassword: Joi.string().valid(Joi.ref("password")).required().label("Confirm Password")
    .messages({
        "any.only": "{{#label}} does not match Password",
        "string.empty": "Confirm Password is required",
        "any.required": "Confirm Password is required"
    }),

  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setErrors({});

    const { error } = registerSchema.validate(form, { abortEarly: false });
    if (error) {
      const formatted = {};
      error.details.forEach((d) => {
        formatted[d.path[0]] = d.message;
      });
      setErrors(formatted);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        `${BASE_URL}/api/user/register`,
        form,
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.data.message === "User registered successfully") {
        navigate("/login");
      } else {
        setMessage(response.data.message || "Registration failed");
      }
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      console.error("Server Response:", err.response?.data);
      switch (serverMsg) {
        case "All fields are required":
          setMessage("Please fill in all fields.");
          break;
        case "Passwords do not match":
          setErrors({ confirmPassword: "Passwords do not match" });
          break;
        case "Password must be at least 6 characters":
          setErrors({ password: "Password must be at least 6 characters" });
          break;
        case "Email already registered":
          setErrors({ email: "Email already registered" });
          break;
        default:
          setMessage(serverMsg || "Something went wrong. Try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen  p-[40px] flex items-center justify-center ">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create an Account
        </h2>
        <div className="w-full flex justify-center">{message}</div>
        <form onSubmit={handleSubmit} className="">

          <div className="pt-2">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700"> Username </label>
            <input type="text" id="username" name="username" value={form.username} onChange={handleChange} placeholder="Enter Username"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent" />
          </div>
          {errors.username && (
            <p className="text-sm text-red-500">{errors.username}</p>
          )}

          <div className="pt-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700" > Email </label>
            <input
              type="text" id="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"/>
          </div>
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email}</p>
          )}

          
          <div className="pt-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700" > Password </label>
            <input type="password" id="password" name="password" value={form.password} onChange={handleChange} placeholder="Enter Password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent" />
          </div>
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password}</p>
          )}

          {/* Confirm Password */}
          <div className="pt-2">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700"> Confirm Password </label>
            <input type="password" id="confirmPassword" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Enter confirm Password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"/>
          </div>
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword}</p>
          )}
          <button type="submit" className="w-full mt-3 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-4 rounded-md transition duration-200">
            {loading ? (
              <div className="flex justify-center text-2xl">
                <FaSpinner className="animate-spin" />
              </div>
            ) : (
              "Register"
            )}
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
