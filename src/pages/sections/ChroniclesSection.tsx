import React from 'react';

const ChroniclesSection: React.FC = () => (
  <div className="max-w-4xl mx-auto bg-white/50 p-8 rounded-xl shadow-sm">
    <h2 className="text-3xl font-bold text-[#8A6F60] mb-8 text-center">記紀と五王：歴史の空白を繋ぐ</h2>
    <p className="text-lg leading-relaxed mb-6">
      邪馬台国の時代から約150年後、5世紀になると「倭の五王」が中国の歴史書に登場し、日本の歴史書『古事記』『日本書紀』（記紀）の天皇と比定されています。この確実な年代基準点から遡ることで、3世紀の邪馬台国と後の大和政権の関係性を探る試みが行われています。
    </p>
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-[#8A6F60] mb-2">神功皇后と卑弥呼の同一視</h3>
        <p>記紀に登場する伝説的な女帝・神功皇后と卑弥呼を同一人物と見なす説。かつては有力でしたが、年代の矛盾などから現在では否定的な見方が主流です。しかし、卑弥呼の伝説が神功皇后の物語の原型になった可能性は指摘されています。</p>
      </div>
      <div>
        <h3 className="text-xl font-bold text-[#8A6F60] mb-2">倭の五王の比定</h3>
        <p>5世紀に中国に朝貢した倭の五王（讃・珍・済・興・武）は、記紀の天皇に比定されています。特に最後の「武」は雄略天皇であることが確実視されており、この時代の歴史を具体的に知るための重要な手がかりです。この5世紀の確かな歴史から、空白の4世紀を経て3世紀の邪馬台国を振り返ることで、国家形成の連続性（畿内説）や断絶・征服（九州説）の議論が深まります。</p>
      </div>
      <div className="overflow-x-auto mt-6">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="border-b-2 border-[#C89F91] p-3">倭王</th>
              <th className="border-b-2 border-[#C89F91] p-3">比定される天皇（有力説）</th>
              <th className="border-b-2 border-[#C89F91] p-3">時期</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-[#EAE1D9]/50">
              <td className="p-3 border-b border-gray-200">讃 (サン)</td>
              <td className="p-3 border-b border-gray-200">履中天皇 or 仁徳天皇</td>
              <td className="p-3 border-b border-gray-200">5世紀前半</td>
            </tr>
            <tr className="hover:bg-[#EAE1D9]/50">
              <td className="p-3 border-b border-gray-200">珍 (チン)</td>
              <td className="p-3 border-b border-gray-200">反正天皇</td>
              <td className="p-3 border-b border-gray-200">5世紀前半</td>
            </tr>
            <tr className="hover:bg-[#EAE1D9]/50">
              <td className="p-3 border-b border-gray-200">済 (セイ)</td>
              <td className="p-3 border-b border-gray-200">允恭天皇</td>
              <td className="p-3 border-b border-gray-200">5世紀中頃</td>
            </tr>
            <tr className="hover:bg-[#EAE1D9]/50">
              <td className="p-3 border-b border-gray-200">興 (コウ)</td>
              <td className="p-3 border-b border-gray-200">安康天皇</td>
              <td className="p-3 border-b border-gray-200">5世紀後半</td>
            </tr>
            <tr className="hover:bg-[#EAE1D9]/50">
              <td className="p-3 border-b border-gray-200">武 (ブ)</td>
              <td className="p-3 border-b border-gray-200">雄略天皇</td>
              <td className="p-3 border-b border-gray-200">5世紀後半</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default ChroniclesSection;
