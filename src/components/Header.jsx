
import React from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, User, Receipt } from 'lucide-react';

const Header = () => {
  const { user, logout, getRemainingInvoices } = useAuth();
  const remainingInvoices = getRemainingInvoices();

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Receipt className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">InvoiceFlow</h1>
          </div>
          {user && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="h-4 w-4" />
              <span className="capitalize">{user.role}: {user.username}</span>
              {remainingInvoices !== null && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                  {remainingInvoices} invoices left today
                </span>
              )}
            </div>
          )}
        </div>
        
        {user && (
          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        )}
      </div>
    </header>
  );
};

export default Header;
