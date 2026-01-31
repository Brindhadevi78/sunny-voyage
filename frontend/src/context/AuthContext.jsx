import { createContext, useState, useCallback, useEffect } from "react";

export const AuthContext = createContext();

const AUTH_LOGOUT_EVENT = "auth:logout";

function getStoredAuth() {
  try {
    const token = localStorage.getItem("token");
    const userJson = localStorage.getItem("user");
    if (token && userJson) {
      return { token, user: JSON.parse(userJson) };
    }
  } catch (e) {
    console.warn("Failed to read stored auth", e);
  }
  // Clear any invalid stored data
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  return { token: null, user: null };
}

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({ token: null, user: null });

  // Clear stored auth on app start
  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }, []);

  const login = useCallback((userData, jwtToken) => {
    if (!userData || !jwtToken) return;
    localStorage.setItem("token", jwtToken);
    localStorage.setItem("user", JSON.stringify(userData));
    setAuth({ token: jwtToken, user: userData });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuth({ token: null, user: null });
  }, []);

  useEffect(() => {
    const handler = () => setAuth(getStoredAuth());
    window.addEventListener(AUTH_LOGOUT_EVENT, handler);
    return () => window.removeEventListener(AUTH_LOGOUT_EVENT, handler);
  }, []);

  return (
    <AuthContext.Provider value={{ user: auth.user, token: auth.token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};