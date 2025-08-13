import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { useDecodedToken } from '../hooks/useDecodedToken';


export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('userToken'));
  const decodedUser = useDecodedToken(token);
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    setUser(decodedUser || null);
  }, [decodedUser]);

  const login = (token) => {
    localStorage.setItem('userToken', token);
    setToken(token); 
  };

  const logout = (callback) => {
    localStorage.removeItem('userToken');
    setUser(null);
    setToken(null);
    if (callback) callback();
  };
  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
