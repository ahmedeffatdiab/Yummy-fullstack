import axios from 'axios';
import Joi from 'joi';
import React, { useContext, useState } from 'react';
import { FaSpinner } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext';
import BASE_URL from "../../../config"; 
const Login = () => {
  const { login } = useContext(AuthContext);
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const loginSchema = Joi.object({
    email: Joi.string()
      .pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/)
      .required()
      .label('Email')
      .messages({
        'string.pattern.base': 'Please enter a valid Gmail address (e.g., example@gmail.com)',
        'string.empty': 'Email is required',
        'any.required': 'Email is required',
      }),
    password: Joi.string().min(6).required().label('Password').messages({
      'string.empty': 'Password is required',
      'string.min': 'Password must be at least 6 characters',
    }),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError({});

    const trimmedForm = {
      email: form.email.trim(),
      password: form.password.trim(),
    };

    const { error } = loginSchema.validate(trimmedForm, { abortEarly: false });

    if (error) {
      const errorForm = {};
      error.details.forEach((d) => {
        errorForm[d.path[0]] = d.message;
      });
      setError(errorForm);
      setLoading(false);
      return; // ✅ Stop execution if validation fails
    }

    try {
      const response = await axios.post(`${BASE_URL}/api/user/login`, trimmedForm, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const { message: serverMsg, token } = response.data;

      if (serverMsg === "User Logined successfully" && token) {
        login(token); 
        navigate('/'); 
      } else {
        setMessage(serverMsg || 'Login failed');
      }
    } catch (err) {
      const serverMsg = err?.response?.data?.message;

      switch (serverMsg) {
        case 'Invalid Email':
          setError({ email: 'Invalid Email' });
          break;
        case 'Invalid Password':
          setError({ password: 'Invalid Password' });
          break;
        default:
          setMessage(serverMsg || 'Something went wrong. Try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login to Yummy</h2>

        {message && (
          <div className="mb-4 text-center text-red-500 text-sm">{message}</div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="text"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
            />
            {error.email && (
              <p className="text-sm text-red-500 mt-1">{error.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
            />
            {error.password && (
              <p className="text-sm text-red-500 mt-1">{error.password}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
            disabled={loading}
          >
            {loading ? (
              <div className="flex justify-center text-xl">
                <FaSpinner className="animate-spin" />
              </div>
            ) : (
              'Login'
            )}
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-yellow-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
