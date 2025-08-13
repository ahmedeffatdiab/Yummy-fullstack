// src/components/NetworkWrapper.jsx
import React, { useEffect, useState } from 'react';

const NetworkWrapper = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      {!isOnline && (
        // <div className=' w-full h-full relative'>
        //     <div className="bg-red-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center py-2 z-50   shadow">
        //         ⚠️ You're currently offline. Some features may not work.
        //     </div>
        // </div>
        <div className="w-full h-full relative">
  <div className="bg-red-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center text-2xl p-4 z-50 shadow">
    ⚠️ You're currently offline. Some features may not work.
  </div>
</div>
        
      )}
      <div className={`${!isOnline ? 'mt-12' : ''}`}>
        {children}
      </div>
    </>
  );
};

export default NetworkWrapper;
