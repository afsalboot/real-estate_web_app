import { createContext, useEffect, useState } from "react";


export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("userData")) || null
  );


  const updateUser = (data) => {
    setCurrentUser(data)
  }


  

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("userData", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("userData");
    }
  }, [currentUser]);


  return (
    
    <AuthContext.Provider value={ { currentUser, updateUser } }>
      {children}
    </AuthContext.Provider>
  );
};
