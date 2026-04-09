import React, { createContext, useContext, useState } from "react";

// ✅ Context untuk menyimpan data user yang login
const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const login = (email, name = '') => {
    setUser({ name: name || email.split('@')[0], email, phone: '' });
  };

  const register = (name, email, phone) => {
    setUser({ name, email, phone });
  };

  const logout = () => {
    setUser({ name: '', email: '', phone: '' });
  };

  return (
    <UserContext.Provider value={{ user, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
