import { router } from 'expo-router';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated (e.g., from AsyncStorage)
    // For now, we'll simulate a check
    const checkAuthStatus = async () => {
      // TODO: Implement actual auth check (AsyncStorage, API call, etc.)
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = () => {
    setIsAuthenticated(true);
    router.replace('/(tabs)');
  };

  const logout = () => {
    setIsAuthenticated(false);
    // TODO: Clear any stored tokens, user data, etc.
    router.replace('/login');
  };

  const value = {
    isAuthenticated,
    login,
    logout,
    isLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
