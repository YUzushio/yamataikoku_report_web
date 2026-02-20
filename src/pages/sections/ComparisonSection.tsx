import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

// 時期の順序（0=最古 → 7=最新）。ルーラー・フィルタ用
const PERIODS = [
  { id: 0, label: '紀元前3世紀' },
  { id: 1, label: '紀元前2世紀' },
  { id: 2, label: '紀元前1世紀' },
  { id: 3, label: '1世紀' },
  { id: 4, label: '2世紀' },
  { id: 5, label: '3世紀' },
  { id: 6, label: '4世紀前半' },
  { id: 7, label: '4世紀後半' },
];

const artifactData: Array<{
  name: string;
  type: string;
  period: string;
  periodOrderMin: number;
  periodOrderMax: number;
  desc: string;
  coords: [number, number];
}> = [
  { name: '加茂岩倉遺跡', type: 'dotaku', period: '紀元前2世紀〜紀元後1世紀', periodOrderMin: 1, periodOrderMax: 3, desc: '39個の銅鐸が一括出土。弥生時代中期から後期にかけての埋納。', coords: [132.96, 35.35] },
  { name: '荒神谷遺跡', type: 'dohoko', period: '紀元前2世紀〜紀元前1世紀', periodOrderMin: 1, periodOrderMax: 2, desc: '大量の銅剣・銅矛・銅戈が出土。弥生時代中期頃の祭祀跡。', coords: [132.89, 35.33] },
  { name: '平原遺跡', type: 'dokyo', period: '2世紀後半〜3世紀初頭', periodOrderMin: 4, periodOrderMax: 5, desc: '大型内行花文鏡など多数の鏡が出土。伊都国王の墓とされる。', coords: [130.22, 33.55] },
  { name: '黒塚古墳', type: 'dokyo', period: '4世紀前半', periodOrderMin: 6, periodOrderMax: 6, desc: '33面の三角縁神獣鏡が出土。古墳時代前期の埋葬状況を示す。', coords: [135.82, 34.57] },
  { name: '箸墓古墳', type: 'dokyo', period: '3世紀後半', periodOrderMin: 5, periodOrderMax: 5, desc: '卑弥呼の墓説。最古級の前方後円墳であり、周辺から鏡が出土。', coords: [135.84, 34.53] },
  { name: '吉野ヶ里遺跡', type: 'dohoko', period: '紀元前1世紀〜3世紀', periodOrderMin: 2, periodOrderMax: 5, desc: '九州の有力な環濠集落。各時期の青銅器や鋳型が出土。', coords: [130.38, 33.32] },
  { name: '桜ヶ丘遺跡', type: 'dotaku', period: '1世紀〜2世紀', periodOrderMin: 3, periodOrderMax: 4, desc: '14個の銅鐸が出土。三遠式・近畿式が併存する弥生後期。', coords: [134.57, 35.18] },
  { name: '須玖岡本遺跡', type: 'dohoko', period: '紀元前1世紀〜1世紀半ば', periodOrderMin: 2, periodOrderMax: 3, desc: '奴国の中心地。王墓の木棺墓から多量の鏡や武器形青銅器が出土。', coords: [130.43, 33.53] },
  { name: '椿井大塚山古墳', type: 'dokyo', period: '3世紀末〜4世紀初頭', periodOrderMin: 5, periodOrderMax: 6, desc: '多数の三角縁神獣鏡が出土。初期ヤマト王権との関わりが深い。', coords: [135.79, 34.80] },
  { name: '唐古・鍵遺跡', type: 'dotaku', period: '紀元前3世紀〜3世紀半ば', periodOrderMin: 0, periodOrderMax: 5, desc: '弥生時代を通じて存続した大集落。銅鐸の鋳型など製作関連遺物が豊富。', coords: [135.79, 34.55] },
  { name: '大岩山遺跡', type: 'dotaku', period: '1世紀〜2世紀', periodOrderMin: 3, periodOrderMax: 4, desc: '計24個の銅鐸が出土。近畿式銅鐸の発展を示す重要な埋納遺跡。', coords: [136.03, 35.08] },
  { name: '佐味田宝塚古墳', type: 'dokyo', period: '4世紀後半', periodOrderMin: 7, periodOrderMax: 7, desc: '家屋文鏡などの重要文化財を含む多量の銅鏡が出土した古墳。', coords: [135.74, 34.55] },
];
  
const artifactTypes = [
  { key: 'dohoko', label: '銅矛・銅戈', color: 'rgba(217, 95, 6, 0.8)', hex: '#d95f06' },
  { key: 'dotaku', label: '銅鐸', color: 'rgba(27, 158, 119, 0.8)', hex: '#1b9e77' },
  { key: 'dokyo', label: '銅鏡', color: 'rgba(117, 112, 179, 0.8)', hex: '#7570b3' },
];

const mapContainerStyle = {
  width: '100%',
  height: '60vh',
  maxHeight: '500px',
  margin: '0 auto' as const,
};
const center = { lat: 34.0, lng: 133.0 };

function createLabelOverlay(position: google.maps.LatLngLiteral, text: string, color: string) {
  class LabelOverlay extends google.maps.OverlayView {
    private div: HTMLDivElement | null = null;
    constructor(
      private pos: google.maps.LatLngLiteral,
      private labelText: string,
      private labelColor: string,
    ) {
      super();
    }
    onAdd() {
      this.div = document.createElement('div');
      this.div.style.position = 'absolute';
      this.div.style.whiteSpace = 'nowrap';
      this.div.style.fontSize = '14px';
      this.div.style.fontWeight = 'bold';
      this.div.style.color = this.labelColor;
      this.div.style.pointerEvents = 'none';
      this.div.style.transform = 'translate(-50%, -100%)';
      this.div.textContent = this.labelText;
      const pane = this.getPanes()?.overlayMouseTarget;
      if (pane) pane.appendChild(this.div);
    }
    draw() {
      if (!this.div) return;
      const projection = this.getProjection();
      if (!projection) return;
      const point = projection.fromLatLngToDivPixel(new google.maps.LatLng(this.pos.lat, this.pos.lng));
      if (!point) return;
      this.div.style.left = point.x + 'px';
      this.div.style.top = (point.y - 28) + 'px';
    }
    onRemove() {
      if (this.div?.parentNode) this.div.parentNode.removeChild(this.div);
      this.div = null;
    }
  }
  return new LabelOverlay(position, text, color);
}

// カスタム二点ルーラー（下限・上限をドラッグで指定）
const PERIOD_MAX = PERIODS.length - 1;

function PeriodRuler({
  value,
  onChange,
}: {
  value: [number, number];
  onChange: (v: [number, number]) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<'min' | 'max' | null>(null);

  const valueToPercent = (v: number) => (v / PERIOD_MAX) * 100;
  const percentToValue = (p: number) => Math.round((p / 100) * PERIOD_MAX);

  useEffect(() => {
    if (dragging === null) return;
    const update = (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const next = percentToValue(x * 100);
      if (dragging === 'min') {
        onChange([Math.min(next, value[1]), value[1]]);
      } else {
        onChange([value[0], Math.max(next, value[0])]);
      }
    };
    const onMouseMove = (e: MouseEvent) => update(e.clientX);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length) update(e.touches[0].clientX);
    };
    const onUp = () => setDragging(null);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [dragging, value, onChange]);

  const pMin = valueToPercent(value[0]);
  const pMax = valueToPercent(value[1]);
  const isFullRange = value[0] === 0 && value[1] === PERIOD_MAX;

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-medium text-stone-600 w-28">
          {isFullRange ? 'すべての時期' : `${PERIODS[value[0]].label} 〜 ${PERIODS[value[1]].label}`}
        </span>
      </div>
      <div
        ref={trackRef}
        className="relative h-8 flex items-center cursor-pointer select-none"
        onMouseLeave={() => dragging && setDragging(null)}
      >
        {/* トラック背景 */}
        <div className="absolute inset-x-0 h-2 rounded-full bg-stone-200" />
        {/* 選択範囲のハイライト */}
        <div
          className="absolute h-2 rounded-full bg-[#8A6F60]/40 pointer-events-none"
          style={{ left: `${pMin}%`, width: `${pMax - pMin}%` }}
        />
        {/* 下限つまみ */}
        <div
          className="absolute w-5 h-5 rounded-full border-2 border-[#8A6F60] bg-white shadow cursor-grab active:cursor-grabbing z-10 touch-none"
          style={{ left: `calc(${pMin}% - 10px)` }}
          onMouseDown={(e) => { e.preventDefault(); setDragging('min'); }}
          onTouchStart={(e) => { e.preventDefault(); setDragging('min'); }}
          role="slider"
          aria-valuemin={0}
          aria-valuemax={PERIOD_MAX}
          aria-valuenow={value[0]}
          aria-label="時期の下限"
        />
        {/* 上限つまみ */}
        <div
          className="absolute w-5 h-5 rounded-full border-2 border-[#8A6F60] bg-white shadow cursor-grab active:cursor-grabbing z-10 touch-none"
          style={{ left: `calc(${pMax}% - 10px)` }}
          onMouseDown={(e) => { e.preventDefault(); setDragging('max'); }}
          onTouchStart={(e) => { e.preventDefault(); setDragging('max'); }}
          role="slider"
          aria-valuemin={0}
          aria-valuemax={PERIOD_MAX}
          aria-valuenow={value[1]}
          aria-label="時期の上限"
        />
      </div>
      <div className="flex justify-between mt-1 text-[10px] text-stone-400 px-0.5">
        {PERIODS.map(p => (
          <span key={p.id}>{p.label.replace('世紀', 'C').replace('前半', '前').replace('後半', '後')}</span>
        ))}
      </div>
    </div>
  );
}

const ComparisonSection: React.FC = () => {
  const [visibleTypes, setVisibleTypes] = useState(['dohoko', 'dotaku', 'dokyo']);
  // 時期の下限・上限（0〜7）。デフォルトは全範囲 [0, 7]
  const [rulerRange, setRulerRange] = useState<[number, number]>([0, PERIOD_MAX]);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [selected, setSelected] = useState<typeof artifactData[0] | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const labelOverlaysRef = useRef<google.maps.OverlayView[]>([]);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);

  const getColor = (type: string) => artifactTypes.find(t => t.key === type)?.hex ?? '#666';

  const createMarkers = useCallback((map: google.maps.Map) => {
    if (typeof google === 'undefined') return;
    const g = google.maps;
    const [rMin, rMax] = rulerRange;
    const filtered = artifactData.filter(
      a => visibleTypes.includes(a.type) && a.periodOrderMin <= rMax && a.periodOrderMax >= rMin
    );

    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];
    labelOverlaysRef.current.forEach(o => o.setMap(null));
    labelOverlaysRef.current = [];
    infoWindowRef.current?.close();

    if (!infoWindowRef.current) {
      infoWindowRef.current = new g.InfoWindow();
      infoWindowRef.current.addListener('closeclick', () => setSelected(null));
    }
    const infoWindow = infoWindowRef.current;

    filtered.forEach((a) => {
      const pos = { lat: a.coords[1], lng: a.coords[0] };
      const hex = getColor(a.type);

      const labelOverlay = createLabelOverlay(pos, a.name, hex);
      labelOverlay.setMap(map);
      labelOverlaysRef.current.push(labelOverlay);

      const marker = new g.Marker({
        map,
        position: pos,
        icon: {
          path: g.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: hex,
          fillOpacity: 1,
          strokeWeight: 1,
          strokeColor: '#fff',
        },
      });
      marker.addListener('click', () => {
        setSelected(a);
        infoWindow.setContent(
          `<div style="min-width:200px">
            <h3 style="font-weight:bold;font-size:1.125rem;margin-bottom:0.25rem">${a.name}</h3>
            <p style="font-size:0.75rem;color:#7570b3;margin-bottom:0.35rem">出土時期: ${a.period}</p>
            <p style="font-size:0.875rem;color:#444">${a.desc}</p>
          </div>`
        );
        infoWindow.open(map, marker);
      });
      markersRef.current.push(marker);
    });
  }, [visibleTypes, rulerRange]);

  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    createMarkers(mapRef.current);
    return () => {
      markersRef.current.forEach(m => m.setMap(null));
      markersRef.current = [];
      labelOverlaysRef.current.forEach(o => o.setMap(null));
      labelOverlaysRef.current = [];
      infoWindowRef.current?.close();
    };
  }, [mapReady, visibleTypes, rulerRange, createMarkers]);

  return (
    <section className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-stone-800 mb-2">証拠の比較：文献と考古学から迫る</h2>
        <p className="text-stone-600">考古学的な発見は、文献の記述を物的に裏付ける重要な証拠です。特に、青銅器の分布は、弥生時代の日本に異なる文化圏が存在したことを示唆しています。地図上のマーカーをクリックすると説明を表示します。</p>
      </div>
      <div className="flex justify-center items-center gap-6 mb-6 flex-wrap">
        {artifactTypes.map(t => (
          <label key={t.key} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={visibleTypes.includes(t.key)}
              onChange={e => setVisibleTypes(v => e.target.checked ? [...v, t.key] : v.filter(x => x !== t.key))}
            />
            <span className="font-medium" style={{ color: t.hex }}>{t.label}</span>
          </label>
        ))}
      </div>

      {/* 時期ルーラー（下限・上限）: デフォルトは全範囲。つまみを動かすと該当範囲の地点のみ表示 */}
      <div className="bg-white/70 rounded-lg p-4 mb-4 border border-stone-100">
        <p className="text-sm font-medium text-stone-700 mb-2">表示する時期の範囲（ルーラーのつまみで下限・上限を指定）</p>
        <PeriodRuler value={rulerRange} onChange={setRulerRange} />
      </div>

      <div className="bg-white/50 p-4 rounded-xl shadow-sm">
        <LoadScript
          googleMapsApiKey={import.meta.env['VITE_GOOGLE_MAPS_API_KEY']}
          language="ja"
          onLoad={() => setScriptLoaded(true)}
        >
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={6}
            onLoad={(map) => {
              mapRef.current = map;
              setTimeout(() => {
                createMarkers(map);
                setMapReady(true);
              }, 150);
            }}
            onUnmount={() => {
              mapRef.current = null;
              setMapReady(false);
              markersRef.current.forEach(m => m.setMap(null));
              markersRef.current = [];
              labelOverlaysRef.current.forEach(o => o.setMap(null));
              labelOverlaysRef.current = [];
              infoWindowRef.current?.close();
            }}
            options={{
              streetViewControl: false,
              mapTypeControl: true,
              fullscreenControl: false,
              gestureHandling: 'greedy',
              mapTypeId: 'roadmap',
            }}
          />
        </LoadScript>
      </div>
    </section>
  );
};

export default ComparisonSection;
