// import { Navigate } from 'react-router-dom';
// import { useDecodedToken } from '../hooks/useDecodedToken';

// const ProtectedRoute = ({ children }) => {
//   const user = useDecodedToken();
//   console.log(user)
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }
//   const isAdmin = user.isAdmin === true;
//   const subscription = user.subscription;
//   const hasValidSubscription = subscription?.expiresAt && new Date(subscription.expiresAt) > new Date();
//   if (isAdmin || hasValidSubscription) {
//     return children;
//   }
//   return <Navigate to="/subscription" replace />;
// };

// export default ProtectedRoute;

// ProtectedRoute.js
import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  console.log(user)
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = user.isAdmin === true;
  const subscription = user.subscription;
  const hasValidSubscription =
    subscription?.expiresAt && new Date(subscription.expiresAt) > new Date();

  if (isAdmin || hasValidSubscription) {
    return children;
  }

  return <Navigate to="/subscription" replace />;
};

export default ProtectedRoute;
