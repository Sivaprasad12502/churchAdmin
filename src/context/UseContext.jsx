import {  useState } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";

export const Context = createContext();
export const ContextProvider = ({ children }) => {
  const navigate = useNavigate()
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("email")) || null,
  );
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const login = ({ email, token, refresh }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("refresh", refresh);
    localStorage.setItem("email", JSON.stringify(email));
    setUser(email);
    setToken(token);
  };
  const logout=()=>{
    localStorage.clear();
    setUser(null)
    setToken(null)
    navigate('/login')
    
  }
  return (
    <Context.Provider value={{ user, token, login, logout }}>
      {children}
    </Context.Provider>
  );
};
