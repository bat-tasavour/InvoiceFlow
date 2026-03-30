
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (username, password) => {
    // Hard-coded credentials
    const users = {
      admin: { username: 'admin', password: 'admin', role: 'admin' },
      customer: { username: 'customer', password: 'customer', role: 'customer' }
    };

    const foundUser = Object.values(users).find(
      u => u.username === username && u.password === password
    );

    if (foundUser) {
      const userSession = {
        username: foundUser.username,
        role: foundUser.role,
        loginTime: new Date().toISOString()
      };
      setUser(userSession);
      localStorage.setItem('currentUser', JSON.stringify(userSession));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('customerInvoiceCount');
    localStorage.removeItem('customerInvoiceDate');
  };

  const canCreateInvoice = () => {
    if (!user) return false;
    if (user.role === 'admin') return true;

    // Check customer daily limit
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('customerInvoiceDate');
    const savedCount = parseInt(localStorage.getItem('customerInvoiceCount') || '0');

    if (savedDate !== today) {
      // Reset count for new day
      localStorage.setItem('customerInvoiceDate', today);
      localStorage.setItem('customerInvoiceCount', '0');
      return true;
    }

    return savedCount < 3;
  };

  const incrementInvoiceCount = () => {
    if (user && user.role === 'customer') {
      const today = new Date().toDateString();
      const savedDate = localStorage.getItem('customerInvoiceDate');
      let count = parseInt(localStorage.getItem('customerInvoiceCount') || '0');

      if (savedDate === today) {
        count += 1;
      } else {
        count = 1;
        localStorage.setItem('customerInvoiceDate', today);
      }

      localStorage.setItem('customerInvoiceCount', count.toString());
    }
  };

  const getRemainingInvoices = () => {
    if (!user || user.role === 'admin') return null;

    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('customerInvoiceDate');
    const savedCount = parseInt(localStorage.getItem('customerInvoiceCount') || '0');

    if (savedDate !== today) return 3;
    return Math.max(0, 3 - savedCount);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      logout,
      canCreateInvoice,
      incrementInvoiceCount,
      getRemainingInvoices
    }}>
      {children}
    </AuthContext.Provider>
  );
};
