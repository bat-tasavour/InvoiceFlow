
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Receipt } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = login(username, password);
      if (success) {
        toast.success('Login successful!');
      } else {
        toast.error('Invalid username or password');
      }
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md shadow-xl border-gray-100">
        <CardHeader className="space-y-1">
          <div className="flex justify-center mb-4">
            <Receipt className="h-12 w-12 text-blue-600" />
          </div>
          <CardTitle className="text-3xl font-bold text-center">InvoiceFlow</CardTitle>
          <CardDescription className="text-center text-gray-500">
            Professional invoicing for everyone
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-11"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11"
                required
              />
            </div>
            <Button type="submit" className="w-full h-11 text-lg font-semibold bg-blue-600 hover:bg-blue-700 transition-colors" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
          
          <div className="mt-8 p-4 bg-blue-50/50 border border-blue-100 rounded-xl text-sm">
            <p className="font-bold text-blue-900 mb-2">Demo Credentials</p>
            <div className="space-y-2 text-blue-800">
              <div className="flex justify-between">
                <span><strong>Admin:</strong> admin</span>
                <span className="text-blue-500 italic">Unlimited</span>
              </div>
              <div className="flex justify-between">
                <span><strong>Customer:</strong> customer</span>
                <span className="text-blue-500 italic">3/day</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
