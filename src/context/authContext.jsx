// context/authContext.js
import React, { createContext, useContext, useState } from 'react';

// Create Context for the User Profile
const UserContext = createContext();

export function useUser() {
  return useContext(UserContext);
}

export const AuthProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(null);

  const setProfile = (profile) => {
    setUserProfile(profile);
  };

  const clearProfile = () => {
    setUserProfile(null);
  };

  return (
    <UserContext.Provider value={{ userProfile, setProfile, clearProfile }}>
      {children}
    </UserContext.Provider>
  );
};
