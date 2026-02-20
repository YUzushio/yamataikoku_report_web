import React, { useState, useEffect, useRef } from 'react';
import { scholars, eras } from './data';

export const GenealogySection = () => {
  const [modalScholar, setModalScholar] = useState<typeof scholars[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<{ [id: string]: HTMLDivElement | null }>({});
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawLines = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const containerRect = container.getBoundingClientRect();
    scholars.forEach(scholar => {
      if (scholar.relations.length > 0) {
        const toEl = cardRefs.current[scholar.id];
        if (!toEl) return;
        const toRect = toEl.getBoundingClientRect();
        const toX = toRect.left + toRect.width / 2 - containerRect.left;
        const toY = toRect.top - containerRect.top;
        scholar.relations.forEach(relationId => {
          const fromEl = cardRefs.current[relationId];
          if (!fromEl) return;
          const fromRect = fromEl.getBoundingClientRect();
          const fromX = fromRect.left + fromRect.width / 2 - containerRect.left;
          const fromY = fromRect.bottom - containerRect.top;
          const midY = (fromY + toY) / 2;
          ctx.beginPath();
          ctx.moveTo(fromX, fromY);
          ctx.lineTo(fromX, midY);
          ctx.lineTo(toX, midY);
          ctx.lineTo(toX, toY);
          ctx.setLineDash([5, 5]);
          ctx.strokeStyle = 'rgba(120, 113, 108, 0.4)';
          ctx.lineWidth = 2;
          ctx.stroke();
        });
      }
    });
  };

  useEffect(() => {
    drawLines();
  }, [modalScholar]);

  useEffect(() => {
    const t1 = setTimeout(drawLines, 100);
    const t2 = setTimeout(drawLines, 400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setTimeout(drawLines, 100);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-stone-800 mb-2">学説の系譜</h2>
        <p className="text-stone-600">江戸時代から現代まで、論争を築き上げてきた研究者たちの流れを辿ります。カードをクリックして詳細を表示します。</p>
      </div>
      <div ref={containerRef} className="timeline-container relative">
        <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ width: '100%', height: '100%' }} />
        {eras.map(era => (
          <div key={era} className="mb-16">
            <h3 className="text-2xl font-bold text-stone-700 mb-6 border-b-2 border-orange-600 pb-2">{era}</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {scholars.filter(s => s.era === era).map(scholar => (
                <div
                  key={scholar.id}
                  ref={el => (cardRefs.current[scholar.id] = el)}
                  className="scholar-card card p-4 border-l-4 cursor-pointer hover:shadow-lg relative z-10 bg-white"
                  style={{ borderColor: scholar.theory.some(t => t.includes('畿内')) ? '#ef4444' : scholar.theory.some(t => t.includes('九州')) ? '#3b82f6' : '#6b7280' }}
                  onClick={() => setModalScholar(scholar)}
                >
                  <h4 className="font-bold text-lg text-stone-800">{scholar.name}</h4>
                  <p className="text-sm text-stone-500">{scholar.period}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {scholar.theory.map(t => (
                      <span key={t} className="px-2 py-0.5 text-xs rounded-full bg-stone-200 text-stone-700">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {modalScholar && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setModalScholar(null)}>
            <div className="bg-white p-8 rounded-xl max-w-lg w-full shadow-lg relative" onClick={e => e.stopPropagation()}>
              <h3 className="text-2xl font-bold text-stone-800 mb-2">{modalScholar.name}</h3>
              <p className="text-md text-stone-500 mb-4">{modalScholar.period}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {modalScholar.theory.map(t => (
                  <span key={t} className="px-3 py-1 text-sm font-semibold rounded-full bg-stone-100 text-stone-800">{t}</span>
                ))}
              </div>
              <p className="text-stone-700 leading-relaxed">{modalScholar.detail}</p>
              <button className="mt-6 px-4 py-2 bg-orange-600 text-white rounded-md" onClick={() => setModalScholar(null)}>閉じる</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
