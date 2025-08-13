// import React, { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const SubscriptionSuccess = () => {
//     useEffect(() => {
//     const query = new URLSearchParams(window.location.search);
//     console.log(query.get("token"))
//     const token = query.get("token");
//     if (token) {
//       localStorage.setItem("userToken", token);
//     }
//   }, []);

//   return (
//     <div className="min-h-screen flex items-center justify-center  px-4">
//       <div className="bg-white rounded-lg shadow-md p-8 max-w-md text-center">
//         <div className="flex justify-center mb-4">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-16 w-16 text-green-500"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//           </svg>
//         </div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-2">
//           Subscription Successful!
//         </h2>
//         <p className="text-gray-600">
//           Thank you for subscribing. You'll start to view all recipes.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SubscriptionSuccess;


// import React, { useEffect, useContext } from 'react';
// import { AuthContext } from '../../Context/AuthContext'; // Adjust path as needed
// import { jwtDecode } from 'jwt-decode'; // Install this if not already installed

// const SubscriptionSuccess = () => {
//   const { setUser } = useContext(AuthContext);

//   useEffect(() => {
//     const query = new URLSearchParams(window.location.search);
//     const token = query.get("token");

//     if (token) {
//       // ✅ Save new token
//       localStorage.setItem("userToken", token);

//       try {
//         // ✅ Decode token and update user context
//         const decodedUser = jwtDecode(token);
//         setUser(decodedUser);

//         // ✅ Redirect after a short delay
//         ; // optional delay to let user see success screen
//       } catch (err) {
//         console.error("Failed to decode token:", err);
//       }
//     }
//   }, [ setUser]);

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4">
//       <div className="bg-white rounded-lg shadow-md p-8 max-w-md text-center">
//         <div className="flex justify-center mb-4">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-16 w-16 text-green-500"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//           </svg>
//         </div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-2">
//           Subscription Successful!
//         </h2>
//         <p className="text-gray-600">
//           Thank you for subscribing. You'll now see all content available.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SubscriptionSuccess;

import React, { useEffect, useContext } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
const SubscriptionSuccess = () => {
  const { login } = useContext(AuthContext);
const navigate = useNavigate();
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get('token');

    if (token) {
      login(token); 
      setTimeout(() => navigate('/login'), 3000); 
      localStorage.removeItem("userToken");
    }
  }, [login, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md text-center">
        <div className="flex justify-center mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 text-green-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Subscription Successful!
        </h2>
        <p className="text-gray-600">
          Thank you for subscribing. You'll now see all content available.
        </p>
      </div>
    </div>
  );
};

export default SubscriptionSuccess;
