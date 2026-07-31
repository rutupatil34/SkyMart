import { createContext, useState } from "react";

export let Auth = createContext();

export const AuthProvider = ({ children }) => {
  const [registerUsers, setRegisterUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );

  const [loggedInUsers, setLoggedInUsers] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")) || null,
  );

  return (
    <Auth.Provider
      value={{
        registerUsers,
        setRegisterUsers,
        loggedInUsers,
        setLoggedInUsers,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
