
import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

// Internal type for storing user data
interface AdminUser extends User {
  password_hash: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  currentUser: User | null;
  login: (username: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  signup: (username: string, password: string) => Promise<{ success: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'ismael_admin_users';
const SESSION_STORAGE_KEY = 'ismael_current_user';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const storedUser = sessionStorage.getItem(SESSION_STORAGE_KEY);
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      return null;
    }
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    // On initial load, check if there are any admin users. If not, create a default one.
    const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
    if (!storedUsers) {
      const defaultAdmin: AdminUser = { username: 'admin', password_hash: 'admin' };
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([defaultAdmin]));
    }
  }, []);

  useEffect(() => {
    // Sync current user with session storage
    if (currentUser) {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [currentUser]);

  const login = useCallback(async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
    const users: AdminUser[] = storedUsers ? JSON.parse(storedUsers) : [];
    
    const user = users.find(u => u.username === username);

    if (user && user.password_hash === password) { // Simple password check
      const userData: User = { username: user.username };
      setCurrentUser(userData);
      return { success: true, message: 'Login successful!' };
    }
    
    return { success: false, message: 'Invalid username or password.' };
  }, []);

  const signup = useCallback(async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
    const users: AdminUser[] = storedUsers ? JSON.parse(storedUsers) : [];

    if (users.some(u => u.username === username)) {
      return { success: false, message: 'Username already exists.' };
    }
    
    const newUser: AdminUser = { username, password_hash: password };
    const updatedUsers = [...users, newUser];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    
    return { success: true, message: 'Account created successfully! Please log in.' };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    navigate('/login');
  }, [navigate]);
  
  const isAuthenticated = !!currentUser;

  return (
    <AuthContext.Provider value={{ isAuthenticated, currentUser, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
