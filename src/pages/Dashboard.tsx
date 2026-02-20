import React, { useState } from 'react';
import IntroSection from './sections/IntroSection';
import JourneySection from './sections/JourneySection';
import ComparisonSection from './sections/ComparisonSection';
import ChroniclesSection from './sections/ChroniclesSection';

const navItems = [
  { id: 'intro', label: '序論' },
  { id: 'journey', label: '行程の謎' },
  { id: 'evidence', label: '証拠の比較' },
  { id: 'chronicles', label: '記紀と五王' },
];

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('intro');

  const renderContent = () => {
    switch (activeTab) {
      case 'intro':
        return <IntroSection />;
      case 'journey':
        return <JourneySection />;
      case 'evidence':
        return <ComparisonSection />;
      case 'chronicles':
        return <ChroniclesSection />;
      default:
        return <IntroSection />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8" style={{ fontFamily: "'Noto Sans JP', 'Inter', sans-serif", backgroundColor: '#FDFBF8', color: '#4A4A4A' }}>
      <style>{`
        .nav-button { transition: all 0.3s ease; border-bottom: 2px solid transparent; }
        .nav-button.active, .nav-button:hover { color: #C89F91; border-bottom-color: #C89F91; }
      `}</style>
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#8A6F60] mb-2">邪馬台国論争</h1>
        <p className="text-lg text-gray-600">古代日本の最大の謎をインタラクティブに探る</p>
      </header>
      <div className="mb-8 flex justify-center">
        <a href="/" className="inline-block px-6 py-2 rounded-full bg-stone-100 text-[#8A6F60] font-semibold shadow hover:bg-stone-200 transition">← ポータルに戻る</a>
      </div>

      <nav className="flex justify-center border-b border-gray-200 mb-12">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-button py-4 px-6 text-lg font-medium ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main>
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
