import React, { useState } from 'react';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Tooltip,
  Legend,
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';

ChartJS.register(LinearScale, PointElement, LineElement, LineController, Tooltip, Legend);

const artifactData = [
  { name: '加茂岩倉遺跡', type: 'dotaku', desc: '39個の銅鐸が出土。', coords: [132.96, 35.35] },
  { name: '荒神谷遺跡', type: 'dohoko', desc: '大量の銅剣・銅矛・銅戈が出土。', coords: [132.89, 35.33] },
  { name: '平原遺跡', type: 'dokyo', desc: '大型内行花文鏡など多数の鏡が出土。', coords: [130.22, 33.55] },
  { name: '黒塚古墳', type: 'dokyo', desc: '33面の三角縁神獣鏡が出土。', coords: [135.82, 34.57] },
  { name: '箸墓古墳', type: 'dokyo', desc: '卑弥呼の墓説。周辺から鏡が出土。', coords: [135.84, 34.53] },
  { name: '吉野ヶ里遺跡', type: 'dohoko', desc: '九州の有力な環濠集落。', coords: [130.38, 33.32] },
  { name: '桜ヶ丘遺跡', type: 'dotaku', desc: '14個の銅鐸が出土。', coords: [134.57, 35.18] },
  { name: '須玖岡本遺跡', type: 'dohoko', desc: '奴国の中心地。多数の青銅器工房跡。', coords: [130.43, 33.53] },
  { name: '椿井大塚山古墳', type: 'dokyo', desc: '多数の三角縁神獣鏡が出土。', coords: [135.79, 34.80] },
];

const artifactTypes = [
  { key: 'dohoko', label: '銅矛・銅戈', color: 'rgba(217, 95, 6, 0.8)' },
  { key: 'dotaku', label: '銅鐸', color: 'rgba(27, 158, 119, 0.8)' },
  { key: 'dokyo', label: '銅鏡', color: 'rgba(117, 112, 179, 0.8)' },
];

const ComparisonSection: React.FC = () => {
  const [visibleTypes, setVisibleTypes] = useState(['dohoko', 'dotaku', 'dokyo']);

  const datasets = artifactTypes.filter(t => visibleTypes.includes(t.key)).map(t => ({
    label: t.label,
    data: artifactData.filter(a => a.type === t.key).map(a => ({ x: a.coords[0], y: a.coords[1], name: a.name, desc: a.desc })),
    backgroundColor: t.color,
    pointStyle: t.key === 'dohoko' ? 'rectRot' : t.key === 'dotaku' ? 'triangle' : 'circle',
    radius: 7,
    hoverRadius: 10,
  }));

  return (
    <section className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-stone-800 mb-2">証拠の比較：文献と考古学から迫る</h2>
        <p className="text-stone-600">考古学的な発見は、文献の記述を物的に裏付ける重要な証拠です。特に、青銅器の分布は、弥生時代の日本に異なる文化圏が存在したことを示唆しています。フィルターを使って、各種青銅器がどこで発見されているかを見てみましょう。</p>
      </div>
      <div className="flex justify-center items-center space-x-6 mb-6">
        {artifactTypes.map(t => (
          <label key={t.key} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={visibleTypes.includes(t.key)}
              onChange={e => setVisibleTypes(v => e.target.checked ? [...v, t.key] : v.filter(x => x !== t.key))}
            />
            <span className="font-medium">{t.label}</span>
          </label>
        ))}
      </div>
      <div className="bg-white/50 p-4 rounded-xl shadow-sm">
        <div className="chart-container" style={{ width: '100%', maxWidth: 800, margin: '0 auto', height: '60vh', maxHeight: 500 }}>
          <Scatter
            data={{ datasets }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                x: { title: { display: true, text: '経度' }, min: 129, max: 137 },
                y: { title: { display: true, text: '緯度' }, min: 32.5, max: 36 },
              },
              plugins: {
                tooltip: {
                  callbacks: {
                    label: (context: any) => `${context.raw.name}: ${context.raw.desc}`,
                  },
                },
                legend: { position: 'bottom' },
              },
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
