import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const login = (name) => {
    setUser({ name: name });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (item) => {
    if (!user) return;
    setCart([...cart, item]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <AuthContext.Provider value={{ user, login, logout, addToCart, cart, cartTotal }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);