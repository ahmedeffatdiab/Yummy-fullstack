import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const useDecodedToken = (token) => {
  const [decoded, setDecoded] = useState(null);

  useEffect(() => {
    if (!token) {
      setDecoded(null);
      return;
    }
    try {
      const result = jwtDecode(token);
      setDecoded(result || null);
    } catch (err) {
      console.error("Token decode error:", err);
      setDecoded(null);
    }
  }, [token]); // react to token changes

  return decoded;
};
