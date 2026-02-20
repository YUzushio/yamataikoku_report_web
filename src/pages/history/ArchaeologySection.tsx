import React, { useState } from 'react';
import { archaeologyCards } from './data';

export const ArchaeologySection = () => {
  const [modalId, setModalId] = useState<string | null>(null);
  const modalCard = archaeologyCards.find(card => card.id === modalId);
  return (
    <section className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-stone-800 mb-2">考古学の視点</h2>
        <p className="text-stone-600">文献史学だけでは解けない謎に、考古学的発見はどのような光と影を投げかけたのでしょうか。</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {archaeologyCards.map(card => (
          <div key={card.id} className="card p-6 flex flex-col">
            <h3 className="text-xl font-bold text-stone-800 mb-3">{card.icon} {card.title}</h3>
            <p className="text-stone-600 flex-grow">{card.summary}</p>
            <button className="show-modal-btn mt-4 text-orange-600 font-semibold" onClick={() => setModalId(card.id)}>詳細を見る →</button>
          </div>
        ))}
      </div>
      {modalCard && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setModalId(null)}>
          <div className="bg-white p-8 rounded-xl max-w-lg w-full shadow-lg relative" onClick={e => e.stopPropagation()}>
            <h3 className="text-2xl font-bold text-stone-800 mb-4">{modalCard.title}</h3>
            <p className="text-stone-700 leading-relaxed mb-4">{modalCard.detail}</p>
            <button className="mt-6 px-4 py-2 bg-orange-600 text-white rounded-md" onClick={() => setModalId(null)}>閉じる</button>
          </div>
        </div>
      )}
    </section>
  );
};
