import React, { useState } from 'react';
import { comparisonData, filterOptions } from './data';

export const HistoryComparisonSection = () => {
  const [filter, setFilter] = useState('all');
  return (
    <section className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-stone-800 mb-2">主要学説の論点比較</h2>
        <p className="text-stone-600">下のボタンで比較したい論点を選択し、各学説の主張を横断的に比べてみましょう。</p>
      </div>
      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {filterOptions.map(opt => (
          <button
            key={opt.key}
            onClick={() => setFilter(opt.key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold ${filter === opt.key ? 'bg-orange-600 text-white' : 'bg-stone-200 text-stone-700'}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {comparisonData.map(theory => (
          <div key={theory.name} className={`card p-6 border-t-4 border-${theory.color}-500`}>
            <h3 className="text-xl font-bold text-stone-800 mb-4">{theory.name}</h3>
            <div className="space-y-4">
              <div className="comparison-item" style={{ display: filter === 'all' || filter === 'proponents' ? 'block' : 'none' }}>
                <h4 className="font-semibold text-sm text-stone-500">主要提唱者</h4>
                <p className="text-stone-700">{theory.proponents}</p>
              </div>
              <div className="comparison-item" style={{ display: filter === 'all' || filter === 'evidence' ? 'block' : 'none' }}>
                <h4 className="font-semibold text-sm text-stone-500">主要論拠</h4>
                <p className="text-stone-700">{theory.evidence}</p>
              </div>
              <div className="comparison-item" style={{ display: filter === 'all' || filter === 'archaeology' ? 'block' : 'none' }}>
                <h4 className="font-semibold text-sm text-stone-500">考古学的証拠</h4>
                <p className="text-stone-700">{theory.archaeology}</p>
              </div>
              <div className="comparison-item" style={{ display: filter === 'all' || filter === 'weakness' ? 'block' : 'none' }}>
                <h4 className="font-semibold text-sm text-stone-500">弱点/批判</h4>
                <p className="text-stone-700">{theory.weakness}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
