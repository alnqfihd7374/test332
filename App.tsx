
import React, { useState } from 'react';
import { AppView } from './types';
import Layout from './components/Layout';
import Converter from './components/Converter';
import Notes from './components/Notes';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.CONVERTER);

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      {activeView === AppView.CONVERTER ? <Converter /> : <Notes />}
      
      {/* Styles for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.4s ease-out forwards;
        }
      `}</style>
    </Layout>
  );
};

export default App;
