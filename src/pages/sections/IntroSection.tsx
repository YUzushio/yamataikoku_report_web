import React from 'react';

const IntroSection: React.FC = () => (
  <div className="max-w-4xl mx-auto bg-white/50 p-8 rounded-xl shadow-sm">
    <h2 className="text-3xl font-bold text-[#8A6F60] mb-6 text-center">失われた王国、邪馬台国</h2>
    <p className="text-lg leading-relaxed mb-4">
      邪馬台国は、3世紀の日本列島に存在したとされる女王・卑弥呼が治める強大な国です。その存在は中国の歴史書『魏志倭人伝』によって記されていますが、その正確な場所は今なお特定されておらず、「九州」と「畿内」の二大有力説が対立し、日本史上最大のミステリーとして知られています。
    </p>
    <p className="text-lg leading-relaxed mb-6">
      この論争は単なる場所探しではありません。『魏志倭人伝』の解釈、考古学的な発見、そして日本の建国神話を記した『古事記』『日本書紀』との関連など、古代史の様々な要素が複雑に絡み合っています。このダッシュボードでは、それらの論点を一つずつ解き明かし、あなた自身が邪馬台国の謎に迫るためのツールを提供します。
    </p>
    <div className="grid md:grid-cols-2 gap-8 mt-8">
      <div className="bg-[#EAE1D9]/60 p-6 rounded-lg text-center">
        <h3 className="text-2xl font-bold text-[#8A6F60] mb-3">九州説</h3>
        <p>『魏志倭人伝』の行程記述や、武器形青銅器の出土分布を主な根拠とし、邪馬台国を九州北部に比定する説。</p>
      </div>
      <div className="bg-[#EAE1D9]/60 p-6 rounded-lg text-center">
        <h3 className="text-2xl font-bold text-[#8A6F60] mb-3">畿内説</h3>
        <p>後の大和政権との連続性や、卑弥呼の墓とされる箸墓古墳、三角縁神獣鏡の分布を根拠に、畿内（奈良盆地）に比定する説。</p>
      </div>
    </div>
  </div>
);

export default IntroSection;
