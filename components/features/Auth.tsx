import React, { useState } from 'react';
import { Button } from '../Button';
import { User, Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { User as UserType } from '../../types';
import { LOGO_URL } from '../../constants';

interface AuthProps {
  onLogin: (user: UserType) => void;
  onBack: () => void;
  view: 'LOGIN' | 'REGISTER';
  switchView: (view: 'LOGIN' | 'REGISTER') => void;
}

const Input = ({ label, type = "text", placeholder, icon }: any) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-text-secondary mb-1">{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
        {icon}
      </div>
      <input 
        type={type}
        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border-soft focus:ring-2 focus:ring-primary-main/30 focus:border-primary-main outline-none transition-all"
        placeholder={placeholder}
      />
    </div>
  </div>
);

export const AuthScreen: React.FC<AuthProps> = ({ onLogin, onBack, view, switchView }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        name: "Srikandi User",
        email: "user@pade.id",
        joinDate: "Oktober 2024",
        completedModules: 4,
        reportsSubmitted: 1
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen px-6 py-8 flex flex-col animate-fade-in bg-white">
      <button onClick={onBack} className="mb-6 p-2 -ml-2 rounded-full hover:bg-gray-100 w-max">
        <ArrowLeft className="w-6 h-6 text-text-primary" />
      </button>

      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        {/* Auth Logo Placement */}
        <div className="mb-6 flex justify-center">
            <img src={LOGO_URL} alt="Pade.id" className="w-20 h-20 object-contain drop-shadow-sm" />
        </div>

        <h1 className="text-3xl font-bold text-primary-main mb-2 text-center">
          {view === 'LOGIN' ? 'Selamat Datang' : 'Buat Akun'}
        </h1>
        <p className="text-text-secondary mb-8 text-center">
          {view === 'LOGIN' ? 'Masuk untuk mengakses progres belajar Anda.' : 'Bergabunglah dengan komunitas Pade.id.'}
        </p>

        <form onSubmit={handleSubmit}>
          {view === 'REGISTER' && (
            <Input label="Nama Lengkap" placeholder="Masukkan nama Anda" icon={<User size={18}/>} />
          )}
          <Input label="Email" type="email" placeholder="contoh@email.com" icon={<Mail size={18}/>} />
          <Input label="Password" type="password" placeholder="••••••••" icon={<Lock size={18}/>} />
          
          {view === 'LOGIN' && (
            <div className="flex justify-end mb-6">
              <button type="button" className="text-sm text-primary-main font-medium hover:underline">
                Lupa Password?
              </button>
            </div>
          )}

          <Button fullWidth isLoading={isLoading} type="submit" className="mb-6">
            {view === 'LOGIN' ? 'Masuk' : 'Daftar Sekarang'}
          </Button>

          <div className="text-center text-sm text-text-secondary">
            {view === 'LOGIN' ? 'Belum punya akun? ' : 'Sudah punya akun? '}
            <button 
              type="button"
              onClick={() => switchView(view === 'LOGIN' ? 'REGISTER' : 'LOGIN')}
              className="text-primary-main font-bold hover:underline"
            >
              {view === 'LOGIN' ? 'Daftar' : 'Masuk'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};