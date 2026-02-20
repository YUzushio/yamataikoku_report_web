import React from 'react';

export const TwoStreamsSection = () => (
  <section className="max-w-5xl mx-auto">
    <div className="text-center mb-8">
      <h2 className="text-3xl font-bold text-stone-800 mb-2">二大潮流：畿内説 vs 九州説</h2>
      <p className="text-stone-600">論争の根幹をなす二つの巨大な学説の対立構造を、論点ごとに比較・分析します。</p>
    </div>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="card p-6">
        <h3 className="text-2xl font-bold text-center text-blue-700 mb-4">九州説 🗺️</h3>
        <p className="text-sm text-stone-600 mb-4">『魏志倭人伝』の里程・方位の記述を素直に解釈すれば、邪馬台国は九州内に収まるとする説。江戸時代からの長い歴史を持つ。</p>
        <div>
          <h4 className="font-bold text-lg text-blue-800 mt-4">主要な論拠</h4>
          <ul className="list-disc list-inside text-stone-700 mt-2 space-y-1">
            <li><strong>里程の解釈：</strong>帯方郡からの総距離（1万2千里）は九州北部に到達する。</li>
            <li><strong>方位の解釈：</strong>行程の方位を大きく変更する必要がない。</li>
            <li><strong>考古学的証拠：</strong>平原遺跡の巨大な鏡や吉野ヶ里遺跡の大規模環濠集落など。</li>
          </ul>
        </div>
      </div>
      <div className="card p-6">
        <h3 className="text-2xl font-bold text-center text-red-700 mb-4">畿内説 🏛️</h3>
        <p className="text-sm text-stone-600 mb-4">『魏志倭人伝』の方位記述に「南を東の誤り」とする解釈を加え、邪馬台国を大和（奈良県）に比定する説。後のヤマト王権との連続性を重視する。</p>
        <div>
          <h4 className="font-bold text-lg text-red-800 mt-4">主要な論拠</h4>
          <ul className="list-disc list-inside text-stone-700 mt-2 space-y-1">
            <li><strong>方位の解釈：</strong>「南」を「東」と読み替えれば、伊都国から畿内に至る。</li>
            <li><strong>考古学的証拠：</strong>3世紀の巨大遺跡である纒向遺跡や、卑弥呼の墓の可能性が指摘される箸墓古墳。</li>
            <li><strong>政治的中心性：</strong>後のヤマト王権の中心地であることの連続性。</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);
