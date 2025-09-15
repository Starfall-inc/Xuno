import React, { useState } from 'react';
import { User, Lock } from 'lucide-react';
import Button from '../components/Button'; // Adjust path if needed
import Logo from '../components/Logo';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with actual login logic (e.g., API call)
    console.log('Login attempted with:', { email, password });
    // For ERP: Redirect to dashboard or handle auth
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-gray-100 dark">
      <div className="w-full max-w-md p-6 space-y-6 bg-gray-800 rounded-lg shadow-md shadow-green-glow">
        <Logo/>
        <p className="text-xs text-center">An Unofficial ERP Frontend</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute top-2.5 left-3 text-green-accent" size={18} />
            <input
              type="email"
              placeholder="Email (Username)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-600 rounded-md focus:border-green-accent focus:ring-green-accent focus:ring-1 bg-gray-700 text-gray-100"
            />
          </div>
          <div className="relative">
            <Lock className="absolute top-2.5 left-3 text-green-accent" size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-600 rounded-md focus:border-green-accent focus:ring-green-accent focus:ring-1 bg-gray-700 text-gray-100"
            />
          </div>
          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>
        <p className="text-center text-sm text-gray-400">
          Forgot password? <a href="#" className="text-green-accent hover:underline">Reset here</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
