import { createContext, useContext, useState } from "react";
import { doctorLogin } from "../api/auth.api";
import { setToken, getToken, removeToken } from "../utils/token";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(getToken())
  );

  const login = async (email, password) => {
    const data = await doctorLogin({ email, password });
    setToken(data.token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    removeToken();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
