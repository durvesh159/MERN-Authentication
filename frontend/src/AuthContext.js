import React, { createContext, useEffect, useState, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';
axios.defaults.baseURL = API;

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('auth');
    return raw ? JSON.parse(raw).user : null;
  });

  const [token, setToken] = useState(() => {
    const raw = localStorage.getItem('auth');
    return raw ? JSON.parse(raw).token : null;
  });

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const signup = async (payload) => {
    const res = await axios.post('/api/auth/signup', payload);
    const { token, user } = res.data;
    setUser(user);
    setToken(token);
    localStorage.setItem('auth', JSON.stringify({ token, user }));
    return res;
  };

  const login = async (payload) => {
    const res = await axios.post('/api/auth/login', payload);
    const { token, user } = res.data;
    setUser(user);
    setToken(token);
    localStorage.setItem('auth', JSON.stringify({ token, user }));
    return res;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth');
    delete axios.defaults.headers.common['Authorization'];
  };

  const fetchProfile = async () => {
    const res = await axios.get('/api/user/profile');
    return res.data;
  };

  return (
    <AuthContext.Provider value={{ user, token, signup, login, logout, fetchProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

// Missing hook added here
function useAuth() {
  return useContext(AuthContext);
}

export { AuthContext, AuthProvider, useAuth };
