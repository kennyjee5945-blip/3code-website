'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Admin() {
  const { t } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      // Mock login - redirect to dashboard
      window.location.href = '/admin/dashboard';
    } else {
      // Mock registration
      alert('Registration successful! Please login.');
      setIsLogin(true);
      setFormData({ username: '', password: '', confirmPassword: '' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Enhanced Tech Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 bg-tech-enhanced"
          style={{
            backgroundImage: 'url(https://thumbs.dreamstime.com/b/abstract-digital-data-stream-world-glowing-code-binary-network-technology-concept-353218522.jpg)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 opacity-30" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-1 flex items-center justify-center py-12">
          <div className="max-w-md w-full mx-auto px-4">
            <div className="card-enhanced p-8 enhanced-shadow">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-white mb-4 font-inter">
                  {isLogin ? t('adminLogin') : t('adminRegister')}
                </h1>
                <div className="text-blue-200 text-sm font-inter">
                  Demo Admin Portal - Static Mockup
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-white font-medium mb-2 font-inter">
                    {t('usernameLabel')}
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white bg-opacity-10 text-white rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 placeholder-blue-300 transition-all font-inter backdrop-blur-sm"
                    placeholder="Enter username"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-white font-medium mb-2 font-inter">
                    {t('passwordLabel')}
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white bg-opacity-10 text-white rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 placeholder-blue-300 transition-all font-inter backdrop-blur-sm"
                    placeholder="Enter password"
                  />
                </div>

                {!isLogin && (
                  <div>
                    <label htmlFor="confirmPassword" className="block text-white font-medium mb-2 font-inter">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white bg-opacity-10 text-white rounded-lg border border-blue-400 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 placeholder-blue-300 transition-all font-inter backdrop-blur-sm"
                      placeholder="Confirm password"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full enhanced-btn px-6 py-3 rounded-lg font-semibold transition-all duration-300 enhanced-shadow font-inter"
                >
                  {isLogin ? t('loginButton') : t('registerButton')}
                </button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-blue-200 hover:text-white transition-colors font-inter font-medium"
                >
                  {isLogin
                    ? "Don't have an account? Register here"
                    : "Already have an account? Login here"
                  }
                </button>
              </div>

              <div className="mt-8 p-4 bg-white bg-opacity-10 rounded-lg border border-blue-400">
                <p className="text-white text-sm text-center font-inter">
                  <strong className="text-blue-200">Demo Credentials:</strong><br />
                  Username: admin<br />
                  Password: demo123
                </p>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
