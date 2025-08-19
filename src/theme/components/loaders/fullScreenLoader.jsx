import React from 'react';
import logo from '/fleetio.png'; 

export default function FullScreenLoader({ message = 'Loading...' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80">
      <div className="flex flex-col items-center space-y-4">
        <img
          src={logo}
          alt="Fleet Logo"
          className="h-20 w-auto mb-4 animate-spin" 
        />
        <p className="text-xl font-semibold text-[#3F7D58]">{message}</p>
      </div>
    </div>
  );
}
