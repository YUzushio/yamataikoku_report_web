import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import History from './pages/History';

const Portal = () => (
  <div className="container mx-auto px-4 py-16 flex flex-col items-center">
    <header className="text-center mb-12">
      <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-2">邪馬台国論争インタラクティブ・ポータル</h1>
      <p className="text-lg text-stone-600">二つの異なる視点から、古代史最大の謎を探る</p>
    </header>
    <nav className="flex flex-col md:flex-row gap-8 mb-12">
      <Link to="/dashboard" className="nav-link text-2xl font-semibold px-8 py-6 bg-white rounded-xl shadow hover:shadow-lg border border-stone-200 text-[#8A6F60] text-center">
        邪馬台国論争インタラクティブ・ダッシュボード<br /><span className="text-base text-stone-500">（1.html）</span>
      </Link>
      <Link to="/history" className="nav-link text-2xl font-semibold px-8 py-6 bg-white rounded-xl shadow hover:shadow-lg border border-stone-200 text-orange-700 text-center">
        インタラクティブ邪馬台国論争史<br /><span className="text-base text-stone-500">（2.html）</span>
      </Link>
    </nav>
    <section className="max-w-2xl bg-white/70 p-8 rounded-xl shadow border border-stone-100 text-center">
      <h2 className="text-2xl font-bold text-stone-800 mb-4">このポータルについて</h2>
      <p className="text-stone-700 leading-relaxed mb-2">
        本サイトは、邪馬台国論争を異なる切り口・デザインで体験できる2つのインタラクティブWebアプリをまとめて公開するためのポータルです。<br />
        それぞれのページで、地図・年表・比較表・考古学的証拠など多角的に論争を探求できます。
      </p>
      <ul className="list-disc list-inside text-stone-600 mt-4 text-left mx-auto" style={{ maxWidth: 400 }}>
        <li><b>1.html:</b> 地図・証拠比較・記紀の視点を重視したダッシュボード型</li>
        <li><b>2.html:</b> 学説の系譜・論点比較・考古学の視点を重視したSPA型</li>
      </ul>
    </section>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  );
} 