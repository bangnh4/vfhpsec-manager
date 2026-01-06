import React, { useState, useEffect } from 'react';
import { auth } from '../firebase-config';
import { signInWithEmailAndPassword } from "firebase/auth";
import { User, Lock, Loader2, CheckSquare, Square } from 'lucide-react';

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRememberMe, setIsRememberMe] = useState(false);
  const [error, setError] = useState('');

  // Tương đương _loadSavedCredentials trong Flutter
  useEffect(() => {
    const savedEmail = localStorage.getItem('remembered_email');
    if (savedEmail) {
      setEmail(savedEmail);
      setIsRememberMe(true);
    }
  }, []);

  // Tương đương _saveCredentials trong Flutter
  const saveCredentials = () => {
    if (isRememberMe) {
      localStorage.setItem('remembered_email', email);
    } else {
      localStorage.removeItem('remembered_email');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ tài khoản và mật khẩu");
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password.trim());
      saveCredentials(); // Lưu email nếu checkbox được tích
      onLoginSuccess();
    } catch (err) {
      setError("Lỗi: Tài khoản hoặc mật khẩu không đúng");
      console.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6" 
         style={{ background: 'linear-gradient(to bottom right, #1a2a6c, #b21f1f, #fdbb2d)' }}>
      
      <div className="max-w-md w-full bg-white rounded-[25px] shadow-2xl overflow-hidden p-9 transform transition-all">
        
        {/* LOGO - Đồng bộ với Container bo tròn trong Flutter */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4 shadow-inner">
            <img src="/assets/logo1.png" alt="Logo" className="h-16 object-contain" 
                 onError={(e) => e.target.src = 'https://via.placeholder.com/150?text=LOGO'} />
          </div>
          <h2 className="text-xl font-bold text-[#1a2a6c] tracking-[1.2px] text-center uppercase">
            Vincom Security System
          </h2>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">
            Security & Patrol Management
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* EMAIL */}
          <div className="space-y-1">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1a2a6c]" size={20} />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-[15px] outline-none focus:ring-2 focus:ring-[#1a2a6c] transition-all text-sm"
                placeholder="Email"
              />
            </div>
          </div>

          {/* MẬT KHẨU */}
          <div className="space-y-1">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1a2a6c]" size={20} />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-[15px] outline-none focus:ring-2 focus:ring-[#1a2a6c] transition-all text-sm"
                placeholder="Mật khẩu"
              />
            </div>
          </div>

          {/* GHI NHỚ & QUÊN MK */}
          <div className="flex items-center justify-between px-1">
            <div 
              className="flex items-center space-x-2 cursor-pointer select-none"
              onClick={() => setIsRememberMe(!isRememberMe)}
            >
              {isRememberMe ? <CheckSquare size={18} className="text-[#1a2a6c]" /> : <Square size={18} className="text-gray-300" />}
              <span className="text-xs text-gray-500">Ghi nhớ email</span>
            </div>
            <button type="button" className="text-xs text-red-500 font-medium hover:underline">
              Quên mật khẩu?
            </button>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-bold text-center border border-red-100 animate-pulse">
              {error}
            </div>
          )}

          {/* NÚT ĐĂNG NHẬP */}
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#1a2a6c] text-white py-4 rounded-[15px] font-bold text-sm tracking-[1.1px] shadow-lg shadow-[#1a2a6c]/30 hover:opacity-90 transition-all flex items-center justify-center space-x-2"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <span>ĐĂNG NHẬP</span>}
          </button>

          <div className="text-center pt-2">
            <span className="text-xs text-gray-500">Chưa có tài khoản? </span>
            <button type="button" className="text-xs font-bold text-[#b21f1f] hover:underline">
              Đăng ký ngay
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;