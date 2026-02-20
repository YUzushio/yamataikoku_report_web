import React, { useState, useEffect, useRef } from 'react';

const navItems = [
  { id: 'overview', label: '概観' },
  { id: 'two-streams', label: '二大潮流' },
  { id: 'genealogy', label: '学説の系譜' },
  { id: 'comparison', label: '論点比較' },
  { id: 'archaeology', label: '考古学の視点' },
];

const OverviewSection = () => (
  <section className="bg-white p-6 md:p-8 rounded-lg shadow-sm border border-stone-200 max-w-3xl mx-auto">
    <h2 className="text-2xl font-bold text-stone-800 mb-4">ようこそ、邪馬台国論争の世界へ</h2>
    <p className="text-stone-700 leading-relaxed mb-4">
      このアプリケーションは、日本古代史における最大のミステリーの一つ、「邪馬台国はどこにあったのか？」という長大な論争の歴史をインタラクティブに探求するために設計されました。報告書の情報を再構成し、単に読むだけでなく、視覚的に比較し、関係性を発見し、自らの手で情報を操作する体験を提供します。
    </p>
    <p className="text-stone-700 leading-relaxed mb-4">
      邪馬台国論争は、中国の史書『魏志倭人伝』の僅かな記述を巡り、江戸時代から現代に至るまで300年以上にわたって続いてきました。それは単なる場所探しの謎解きではなく、古代日本の国家形成、ヤマト王権の起源、そして私たちのアイデンティティの根源に関わる壮大な知的探求の物語です。
    </p>
    <p className="text-stone-700 leading-relaxed">
      上部のナビゲーションを使い、論争の「二大潮流」である畿内説と九州説の対立、学者たちの「学説の系譜」、各説の強みと弱みを比べる「論点比較」、そして論争を大きく動かした「考古学の視点」など、様々な角度からこの論争を旅してください。
    </p>
  </section>
);

const TwoStreamsSection = () => (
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
    {/* 距離解釈の可視化やチャートは後で追加 */}
  </section>
);

// 学者データ
const scholars = [
  { id: 'hakuseki', era: '明治以前', name: '新井白石', period: '1657-1725', theory: ['畿内説', '九州説'], detail: '『古史通或問』で合理的な文献研究を開始。当初は畿内説だったが、後に九州説（筑後国山門郡）に転じた。「やまたいこく」という読みを広めた。', relations: [] },
  { id: 'norinaga', era: '明治以前', name: '本居宣長', period: '1730-1801', theory: ['九州説'], detail: '国学の立場から、卑弥呼は神功皇后の名を騙った九州の女酋長とする「偽僭説」を提唱。天皇が朝貢するはずがないという思想が背景にある。', relations: [] },
  { id: 'naito', era: '明治期〜1945年', name: '内藤湖南', period: '1866-1934', theory: ['畿内説'], detail: '京都帝大教授。「卑弥呼考」で近代的な畿内説を確立。『魏志倭人伝』の方位「南」は「東」の誤りであると主張した。', relations: [] },
  { id: 'shiratori', era: '明治期〜1945年', name: '白鳥庫吉', period: '1865-1942', theory: ['九州説'], detail: '東京帝大教授。「倭女王卑弥呼考」で近代的な九州説を確立。里程記事を重視し、邪馬台国は九州内に収まるとした。', relations: ['hakuseki', 'norinaga'] },
  { id: 'kasai', era: '明治期〜1945年', name: '笠井新也', period: '1884-1969', theory: ['畿内説'], detail: '考古学的見地から箸墓古墳を卑弥呼の墓（倭迹迹日百襲姫命）とする説を提唱。後の考古学的畿内説の基礎を築いた。', relations: ['naito'] },
  { id: 'kobayashi', era: '1945年以降', name: '小林行雄', period: '1911-1989', theory: ['畿内説'], detail: '三角縁神獣鏡を魏からの舶載鏡とし、その分布を大和政権の勢力範囲と結びつけ、畿内説の考古学的支柱を築いた。', relations: ['kasai'] },
  { id: 'mori', era: '1945年以降', name: '森浩一', period: '1928-2019', theory: ['その他/批判的視点'], detail: '三角縁神獣鏡が中国で出土しないことから、日本国内で製作されたとする「国産鏡説」を提唱し、小林説を批判した。', relations: ['kobayashi'] },
  { id: 'yasumoto', era: '1945年以降', name: '安本美典', period: '1928-', theory: ['九州説', '東遷説'], detail: '九州説を支持し、福岡県朝倉市を比定。卑弥呼＝天照大神とし、その子孫（神武天皇）が東遷したとする独自の東遷説を展開。', relations: ['shiratori'] },
  { id: 'okada', era: '1945年以降', name: '岡田英弘', period: '1931-2017', theory: ['その他/批判的視点'], detail: '『魏志倭人伝』の記述は、当時の中国の政治状況からくる誇張・潤色であり、邪馬台国は存在しなかったとする「非存在説」を提唱。', relations: [] },
];
const eras = ['明治以前', '明治期〜1945年', '1945年以降'];

const GenealogySection = () => {
  const [modalScholar, setModalScholar] = useState<null | typeof scholars[0]>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<{ [id: string]: HTMLDivElement | null }>({});
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // サイズ調整
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // container基準の位置取得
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
          ctx.beginPath();
          ctx.moveTo(fromX, fromY);
          ctx.setLineDash([5, 5]);
          ctx.bezierCurveTo(fromX, fromY + 30, toX, toY - 30, toX, toY);
          ctx.strokeStyle = 'rgba(120, 113, 108, 0.4)';
          ctx.lineWidth = 2;
          ctx.stroke();
        });
      }
    });
  }, [modalScholar]); // モーダル開閉時やリサイズ時に再描画

  useEffect(() => {
    const handleResize = () => {
      setTimeout(() => {
        if (canvasRef.current) {
          canvasRef.current.width = 0; // 強制再描画
        }
      }, 100);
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
        {/* モーダル */}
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

const comparisonData = [
  { name: '畿内説', proponents: '内藤湖南, 小林行雄', evidence: '『魏志倭人伝』の方位解釈（南→東）、後のヤマト王権との連続性。', archaeology: '纒向遺跡、箸墓古墳、三角縁神獣鏡の分布。', weakness: '帯方郡からの距離が合わない、三角縁神獣鏡の国産説、7万戸の人口規模。', color: 'red' },
  { name: '九州説', proponents: '白鳥庫吉, 安本美典', evidence: '『魏志倭人伝』の里程解釈（短里説）、方位の素直な解釈、狗奴国の比定、有棺無槨の埋葬法。', archaeology: '甕棺、祇園山古墳、平原遺跡の鏡、吉野ヶ里遺跡。', weakness: '7万戸を擁する巨大遺跡が未発見、魏の待遇との不整合、古墳開始時期の解釈。', color: 'blue' },
  { name: '東遷説', proponents: '和辻哲郎, 久米雅雄, 大和岩雄, 安本美典', evidence: '記紀神話（神武東征）との整合性、考古学的文化圏の変遷、二王朝並立の可能性。', archaeology: '銅鐸文化圏と銅矛文化圏の融合、古墳の成立と伝播。', weakness: '東遷の具体的な時期や形態が不明、神話の史実性への依存。', color: 'green' },
  { name: '存在しなかった説', proponents: '岡田英弘', evidence: '『魏志倭人伝』の記述は中国側の政治的事情による誇張・潤色。', archaeology: '特に関連なし。', weakness: '史料の全面否定に対する反論、考古学的発見との整合性。', color: 'gray' },
  { name: '阿波の可能性', proponents: '石野博信, 菅谷文則', evidence: '3世紀の積石塚・前方後円形墳丘墓の発見、石積み技術の高さ、辰砂採掘遺跡。', archaeology: '西山谷2号墳、萩原2号墓、若杉山遺跡。', weakness: '『魏志倭人伝』の記述との直接的整合性、畿内・九州との関係性。', color: 'purple' },
];
const filterOptions = [
  { key: 'all', label: 'すべて表示' },
  { key: 'proponents', label: '主要提唱者' },
  { key: 'evidence', label: '主要論拠' },
  { key: 'archaeology', label: '考古学的証拠' },
  { key: 'weakness', label: '弱点/批判' },
];

const ComparisonSection = () => {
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

const archaeologyCards = [
  {
    id: 'makimuku',
    title: '纒向遺跡と箸墓古墳',
    summary: '奈良県桜井市にある3世紀前半の巨大集落遺跡。日本各地の土器が出土し、広域な交流を示唆。卑弥呼の墓との説もある箸墓古墳を含み、畿内説の最重要拠点とされる。',
    detail: '纒向遺跡は3世紀前半から古墳時代前期にかけて存続した、画期的な巨大遺跡です。その広さは2km四方にも及び、計画的に配置された大型建物跡や水路が見つかっています。特筆すべきは、出土する土器の半分近くが東海、北陸、山陰、関東、吉備など、西日本から東日本にわたる広範な地域から持ち込まれている点です。これは、纒向が強力な政治的中心地として、各地から人々や物資を集めていたことを示唆しており、畿内説の強力な考古学的根拠となっています。遺跡内にある箸墓古墳は、全長約280mの巨大な前方後円墳で、その築造年代は炭素14年代測定法により西暦240年～260年頃と推定されています。これは『魏志倭人伝』が記す卑弥孤の死期（248年頃）と重なるため、卑弥呼の墓である可能性が古くから指摘されています。',
    icon: '🏺',
  },
  {
    id: 'yoshinogari',
    title: '吉野ヶ里遺跡',
    summary: '佐賀県にある弥生時代の大規模な環濠集落。発見当初は「邪馬台国か」と注目を集め、九州説を勢いづけた。しかし、最盛期が3世紀よりやや前である可能性が指摘されている。',
    detail: '1986年に発見された吉野ヶ里遺跡は、弥生時代としては国内最大級の環濠集落であり、その防御的な構造や物見やぐら、祭殿を思わせる大型建物は、倭人伝が記す「国」の姿を彷彿とさせました。発見当時はマスコミを巻き込んで大きな話題となり、九州説のイメージを具体化する象徴的な遺跡として注目されました。しかし、その後の研究で、遺跡の最盛期は邪馬台国が活動した3世紀中頃よりもやや早い、紀元後1世紀から2世紀頃である可能性が高いことが分かってきました。そのため、現在では邪馬台国そのものではなく、その前段階の北部九州の有力なクニの一つであったと考える見方が主流となっています。',
    icon: '🏯',
  },
  {
    id: 'mirror',
    title: '三角縁神獣鏡の謎',
    summary: '卑弥呼が魏から賜った「銅鏡百枚」の候補とされる鏡。畿内を中心に多数出土するが、中国では出土例がなく「国産説」も有力。畿内説の根幹を揺るがす論争となっている。',
    detail: '『魏志倭人伝』には、景初3年（239年）に卑弥呼が魏の皇帝から「銅鏡百枚」などを賜ったと記されています。かつて小林行雄は、畿内を中心に500面以上出土している三角縁神獣鏡こそがその鏡であり、大和政権が各地の豪族に配布したものだと主張しました（舶載説）。これは畿内説の考古学的な柱の一つでした。しかし、この鏡は中国本土や朝鮮半島では全くと言っていいほど出土しません。この事実から、森浩一や中国の王仲殊らは、魏の工人が日本に来て製作したか、日本の工人が模倣して製作した「国産鏡」であると主張しました。もし国産であれば、魏から賜った鏡とは言えず、畿内説の大きな論拠が揺らぐことになります。現在も舶載説と国産説の論争は続いており、決着はついていません。',
    icon: '🪞',
  },
];

const ArchaeologySection = () => {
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
      {/* モーダル */}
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

const History: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection />;
      case 'two-streams':
        return <TwoStreamsSection />;
      case 'genealogy':
        return <GenealogySection />;
      case 'comparison':
        return <ComparisonSection />;
      case 'archaeology':
        return <ArchaeologySection />;
      default:
        return <OverviewSection />;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-2">インタラクティブ邪馬台国論争史</h1>
        <p className="text-lg text-stone-600">300年にわたる古代史最大の謎を、動的に探る</p>
      </header>
      <div className="mb-8 flex justify-center">
        <a href="/" className="inline-block px-6 py-2 rounded-full bg-stone-100 text-orange-700 font-semibold shadow hover:bg-stone-200 transition">← ポータルに戻る</a>
      </div>
      <nav className="flex justify-center border-b border-stone-200 mb-8 flex-wrap">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-button px-4 py-3 md:px-6 text-stone-600 hover:bg-stone-100 ${activeTab === item.id ? 'active font-bold border-b-4 border-orange-600 text-orange-700' : ''}`}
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

export default History; 