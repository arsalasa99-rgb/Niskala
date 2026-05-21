import React from 'react';
import { User as UserIcon, BookOpen, FileText, Settings, LogOut, ChevronRight } from 'lucide-react';
import { Button } from '../Button';
import { User } from '../../types';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onBack: () => void;
}

const ProfileStat = ({ label, value, icon: Icon }: any) => (
  <div className="bg-white p-4 rounded-xl border border-border-soft flex items-center gap-4 shadow-sm">
    <div className="w-10 h-10 rounded-full bg-primary-main/10 flex items-center justify-center text-primary-main">
      <Icon size={20} />
    </div>
    <div>
      <div className="text-2xl font-bold text-text-primary">{value}</div>
      <div className="text-xs text-text-secondary uppercase tracking-wider">{label}</div>
    </div>
  </div>
);

const MenuLink = ({ label, icon: Icon, isDestructive = false }: any) => (
  <button className={`w-full flex items-center justify-between p-4 rounded-xl bg-white border border-border-soft mb-3 active:scale-[0.98] transition-all ${isDestructive ? 'text-red-500' : 'text-text-primary'}`}>
    <div className="flex items-center gap-3">
      <Icon size={20} className={isDestructive ? 'text-red-500' : 'text-text-secondary'} />
      <span className="font-medium">{label}</span>
    </div>
    <ChevronRight size={18} className="text-gray-300" />
  </button>
);

export const ProfileScreen: React.FC<ProfileProps> = ({ user, onLogout, onBack }) => {
  return (
    <div className="min-h-screen bg-cream-mid pb-20 animate-fade-in">
      {/* Header */}
      <div className="bg-white pt-16 pb-6 px-6 border-b border-border-soft rounded-b-3xl shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-primary-main text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-primary-main/20">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-primary">{user.name}</h1>
            <p className="text-text-secondary text-sm">{user.email}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
           <ProfileStat label="Modul Selesai" value={user.completedModules} icon={BookOpen} />
           <ProfileStat label="Laporan" value={user.reportsSubmitted} icon={FileText} />
        </div>
      </div>

      <div className="px-4 py-6">
        <h3 className="text-sm font-bold text-text-secondary uppercase mb-4 pl-2">Pengaturan Akun</h3>
        <MenuLink label="Edit Profil" icon={UserIcon} />
        <MenuLink label="Pengaturan Aplikasi" icon={Settings} />
        
        <div className="mt-8">
           <Button variant="danger" fullWidth onClick={onLogout} leftIcon={<LogOut size={18}/>}>
             Keluar
           </Button>
        </div>
      </div>
    </div>
  );
};