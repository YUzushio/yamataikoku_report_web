import React, { useState, useRef, useEffect } from 'react';
import IntroSection from './sections/IntroSection';
import JourneySection from './sections/JourneySection';
import ComparisonSection from './sections/ComparisonSection';
import ChroniclesSection from './sections/ChroniclesSection';
import {
  historyNavItems,
  TwoStreamsSection,
  GenealogySection,
  HistoryComparisonSection,
  ArchaeologySection,
} from './history/index';

const dashboardNavItems = [
  { id: 'intro', label: 'ようこそ' },
  { id: 'journey', label: '行程の謎' },
  { id: 'evidence', label: '証拠の比較' },
  { id: 'chronicles', label: '記紀と五王' },
];

const Dashboard: React.FC = () => {
  const [activeDashboardTab, setActiveDashboardTab] = useState('intro');
  const [activeHistoryTab, setActiveHistoryTab] = useState('two-streams');
  const [historyAccordionOpen, setHistoryAccordionOpen] = useState(false);
  const historyContentRef = useRef<HTMLDivElement>(null);
  const [accordionHeight, setAccordionHeight] = useState(0);

  const renderHistoryContent = () => {
    switch (activeHistoryTab) {
      case 'two-streams':
        return <TwoStreamsSection />;
      case 'genealogy':
        return <GenealogySection />;
      case 'comparison':
        return <HistoryComparisonSection />;
      case 'archaeology':
        return <ArchaeologySection />;
      default:
        return <TwoStreamsSection />;
    }
  };

  const renderDashboardContent = () => {
    switch (activeDashboardTab) {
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

  useEffect(() => {
    if (!historyAccordionOpen) {
      setAccordionHeight(0);
      return;
    }
    const measure = () => {
      if (historyContentRef.current) {
        setAccordionHeight(historyContentRef.current.scrollHeight);
      }
    };
    measure();
    const t = setTimeout(measure, 100);
    return () => clearTimeout(t);
  }, [historyAccordionOpen, activeHistoryTab]);

  return (
    <div
      className="container mx-auto px-4 py-8"
      style={{
        fontFamily: "'Noto Sans JP', 'Inter', sans-serif",
        backgroundColor: '#FDFBF8',
        color: '#4A4A4A',
      }}
    >
      <style>{`
        .nav-button { transition: all 0.3s ease; border-bottom: 2px solid transparent; }
        .nav-button.active, .nav-button:hover { color: #C89F91; border-bottom-color: #C89F91; }
        .history-nav-button { transition: all 0.3s ease; border-bottom: 4px solid transparent; }
        .history-nav-button.active { border-bottom-color: #c2410c; color: #c2410c; font-weight: 700; }
        .card { background-color: #fff; border: 1px solid #e7e5e4; border-radius: 0.75rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card:hover { transform: translateY(-5px); box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); }
      `}</style>

      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-[#8A6F60] mb-2">邪馬台国論争</h1>
        <p className="text-lg text-gray-600">古代日本の最大の謎をインタラクティブに探る</p>
      </header>

      {/* History 論争史: タブ + 表示/隠すボタン */}
      <div className="flex flex-wrap items-center justify-center gap-3 border-b border-stone-200 pb-3 mb-4">
        <nav className="flex flex-wrap justify-center gap-1">
          {historyNavItems.map((item: { id: string; label: string }) => (
            <button
              key={item.id}
              type="button"
              className={`history-nav-button px-4 py-3 md:px-6 text-stone-600 hover:bg-stone-100 rounded-t ${
                activeHistoryTab === item.id ? 'active' : ''
              }`}
              onClick={() => setActiveHistoryTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setHistoryAccordionOpen((v) => !v)}
          className="flex items-center gap-1 px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm hover:bg-orange-200 transition"
        >
          {historyAccordionOpen ? (
            <>▲ 論争史を隠す</>
          ) : (
            <>▼ 論争史を表示</>
          )}
        </button>
      </div>

      {/* アコーディオン: 論争史コンテンツ（高さで開閉） */}
      <div
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{ maxHeight: accordionHeight }}
      >
        <div ref={historyContentRef} className="pb-6">
          {renderHistoryContent()}
        </div>
      </div>

      {/* Dashboard タブ一覧 */}
      <nav className="flex justify-center border-b border-gray-200 mb-8 mt-8">
        {dashboardNavItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-button py-4 px-6 text-lg font-medium ${
              activeDashboardTab === item.id ? 'active' : ''
            }`}
            onClick={() => setActiveDashboardTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main>{renderDashboardContent()}</main>
    </div>
  );
};

export default Dashboard;
