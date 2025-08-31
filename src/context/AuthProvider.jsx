import React, { createContext,useEffect,useState } from "react";
import { getLocalStorage, setLocalStorage, validateAndRepairLocalStorage } from "../utils/localStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const refreshData = () => {
    try {
      const {employees, admin} = getLocalStorage();
      setUserData({employees, admin});
    } catch (error) {
      console.error("Error refreshing auth data:", error);
    }
  };

  useEffect(() => {
    try {
      // First validate and repair if needed
      validateAndRepairLocalStorage();
      
      // Then get the data
      const {employees, admin} = getLocalStorage();
      setUserData({employees, admin});
    } catch (error) {
      console.error("Error initializing auth data:", error);
      // Set default data to prevent crashes
      setUserData({employees: [], admin: []});
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Don't render children until initialized
  if (!isInitialized) {
    return null;
  }

  return (
    <AuthContext.Provider value={{...userData, refreshData}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
