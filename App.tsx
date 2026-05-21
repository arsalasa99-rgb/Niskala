import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from './components/Layout';
import { SplashScreen } from './components/SplashScreen';
import { View } from './types';

// Import Modularized Features
import { BerandaScreen } from './components/features/Beranda';
import { BrankasBuktiScreen } from './components/features/BrankasBukti';
import { PemantauanPerangkatScreen } from './components/features/PemantauanPerangkat';
import { AsistenHukumScreen } from './components/features/AsistenHukum';
import { JaringanSOSScreen } from './components/features/JaringanSOS';
import { RuangPemulihanScreen } from './components/features/RuangPemulihan';
import { BaleEdukasiScreen } from './components/features/BaleEdukasi';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [showSplash, setShowSplash] = useState(true);

  // Render Views
  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <BerandaScreen onNavigate={setCurrentView} />;
      case View.BRANKAS_BUKTI:
        return <BrankasBuktiScreen />;
      case View.PEMANTAUAN_PERANGKAT:
        return <PemantauanPerangkatScreen />;
      case View.ASISTEN_HUKUM:
        return <AsistenHukumScreen />;
      case View.JARINGAN_SOS:
        return <JaringanSOSScreen />;
      case View.RUANG_PEMULIHAN:
        return <RuangPemulihanScreen />;
      case View.EDUKASI:
        return <BaleEdukasiScreen />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-8">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Segera Hadir</h2>
            <p className="text-slate-500 mb-6">Fitur ini sedang dalam pengembangan.</p>
            <button onClick={() => setCurrentView(View.HOME)} className="px-4 py-2 glass-panel rounded-md text-slate-700 hover:text-slate-900">Kembali</button>
          </div>
        );
    }
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Layout currentView={currentView} setCurrentView={setCurrentView}>
            {renderView()}
          </Layout>
        </motion.div>
      )}
    </>
  );
};

export default App;
