import { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, signup as apiSignup } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedToken = localStorage.getItem('fs_token');
    const savedUser = localStorage.getItem('fs_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setError('');
    try {
      const { data } = await apiLogin({ email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('fs_token', data.token);
      localStorage.setItem('fs_user', JSON.stringify(data.user));
      return true;
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Login failed. Please check your credentials.';
      setError(msg);
      return false;
    }
  };

  const signup = async (name, email, password) => {
    setError('');
    try {
      const { data } = await apiSignup({ name, email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('fs_token', data.token);
      localStorage.setItem('fs_user', JSON.stringify(data.user));
      return true;
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Sign up failed. Please try again.';
      setError(msg);
      return false;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('fs_token');
    localStorage.removeItem('fs_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, loading, error, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
