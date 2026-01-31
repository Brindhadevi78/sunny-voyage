import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const data = isLogin ? { email, password } : { name, email, password };

      const response = await api.post(endpoint, data);
      let body = response.data;
      if (typeof body === 'string') {
        try {
          body = JSON.parse(body);
        } catch {
          setError('Invalid server response.');
          return;
        }
      }
      body = body || {};
      const userData = body.user ?? body.data?.user;
      const jwtToken = body.token ?? body.data?.token;

      if (!userData || !jwtToken) {
        setError(
          'Server did not return login data. Ensure the backend is running on port 4000 and try again.'
        );
        return;
      }
      // Normalize user so it has id (for localStorage and context)
      const user = {
        id: userData.id ?? userData._id,
        name: userData.name,
        email: userData.email,
        role: userData.role ?? 'user'
      };
      login(user, typeof jwtToken === 'string' ? jwtToken : String(jwtToken));
      
      // Redirect to home page after successful login
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Authentication failed';
      setError(msg);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-100 flex items-center justify-center py-12">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-blue-200">
        <div className="text-center mb-8">
          <div className="mb-4">
            <h1 className="text-4xl font-bold text-black mb-2">🌞 Sunny Voyage</h1>
            <p className="text-gray-600">Share your journeys under the same sun</p>
          </div>
          <h2 className="text-2xl font-bold text-black mb-2">{isLogin ? 'Welcome Back!' : 'Join Our Community'}</h2>
          <p className="text-gray-600 text-sm">{isLogin ? 'Sign in to continue your adventure' : 'Create an account to start sharing your travels'}</p>
        </div>
        {error && <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-black mb-2 font-medium">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white"
                placeholder="Enter your name"
                required
              />
            </div>
          )}
          <div>
            <label className="block text-black mb-2 font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-black mb-2 font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white"
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
          >
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>
        <div className="text-center mt-6">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-amber-600 hover:text-amber-700 font-medium"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;