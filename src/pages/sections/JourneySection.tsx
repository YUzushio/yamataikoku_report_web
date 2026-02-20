import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

type MergedPoint = {
  auther_name: string;
  article_url: string;
  article_title: string;
  summary: string;
  theory: string;
  features: Array<{
    type: string;
    properties: { name: string; description?: string; type?: string; theory?: string };
    geometry: { type: string; coordinates: [number, number] };
  }>;
};

const merged_points: MergedPoint[] = [
  {
    'auther_name': 'Naito Konan',
    'article_url': 'https://ja.wikipedia.org/wiki/内藤湖南',
    'article_title': '畿内説の提唱',
    'summary': '東洋史学者・内藤湖南による畿内説。邪馬台国を大和（奈良県）に比定し、投馬国を山陽道の要衝（備後・岡山付近）とする説です。',
    'theory': 'Kinai',
    features: [
      { type: 'Feature', properties: { name: '帯方郡', description: '行程の出発点。現在の北朝鮮・ソウル付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [126.57, 37.97] } },
      { type: 'Feature', properties: { name: '狗邪韓国', description: '朝鮮半島南部、現在の釜山付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.04, 35.18] } },
      { type: 'Feature', properties: { name: '対馬国', description: '対馬。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.35, 34.40] } },
      { type: 'Feature', properties: { name: '壱岐国', description: '壱岐島。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.70, 33.78] } },
      { type: 'Feature', properties: { name: '末盧国', description: '九州北部、現在の佐賀県唐津市付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.97, 33.45] } },
      { type: 'Feature', properties: { name: '伊都国', description: '九州北部、現在の福岡県糸島市付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
      { type: 'Feature', properties: { name: '奴国', description: '九州北部、現在の福岡市博多区付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.40, 33.59] } },
      { type: 'Feature', properties: { name: '不弥国', description: '九州北部、現在の福岡県春日市付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.47, 33.53] } },
      { type: 'Feature', properties: { name: '投馬国', description: '畿内説での投馬国。岡山県（備後・吉備）付近。', type: 'point', theory: 'Kinai' }, geometry: { type: 'Point', coordinates: [133.92, 34.66] } },
      { type: 'Feature', properties: { name: '邪馬台国', description: '畿内説の代表的拠点。奈良県桜井市（纒向遺跡付近）。', type: 'point', theory: 'Kinai' }, geometry: { type: 'Point', coordinates: [135.84, 34.53] } },
    ]
  },
  {
    'auther_name': 'Shiratori Kurakichi',
    'article_url': 'https://ja.wikipedia.org/wiki/白鳥庫吉',
    'article_title': '九州説の体系化',
    'summary': '東洋史学者・白鳥庫吉による九州説。邪馬台国を筑後（福岡県南部）の山門郡とし、投馬国を日向や大分方面に比定しました。',
    'theory': 'Kyushu',
    features: [
      { type: 'Feature', properties: { name: '帯方郡', description: '行程の出発点。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [126.57, 37.97] } },
      { type: 'Feature', properties: { name: '狗邪韓国', description: '朝鮮半島南部。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.04, 35.18] } },
      { type: 'Feature', properties: { name: '対馬国', description: '対馬。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.35, 34.40] } },
      { type: 'Feature', properties: { name: '壱岐国', description: '壱岐島。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.70, 33.78] } },
      { type: 'Feature', properties: { name: '末盧国', description: '佐賀県唐津市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.97, 33.45] } },
      { type: 'Feature', properties: { name: '伊都国', description: '福岡県糸島市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
      { type: 'Feature', properties: { name: '奴国', description: '福岡市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.40, 33.59] } },
      { type: 'Feature', properties: { name: '不弥国', description: '福岡県。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.47, 33.53] } },
      { type: 'Feature', properties: { name: '投馬国', description: '九州説における投馬国。大分県（西都）付近。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [131.60, 33.23] } },
      { type: 'Feature', properties: { name: '邪馬台国', description: '九州説。福岡県山門郡（現在の瀬高町・柳川付近）。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [130.50, 33.10] } },
    ]
  },
  {
    'auther_name': 'Enoki Kazuo',
    'article_url': 'https://ja.wikipedia.org/wiki/榎一雄',
    'article_title': '放射説の提唱',
    'summary': '榎一雄による「放射説」。伊都国を基点として各国へ放射状に移動したと解釈し、邪馬台国を筑後平野に比定しました。',
    'theory': 'Kyushu',
    features: [
      { type: 'Feature', properties: { name: '帯方郡', description: '行程の出発点。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [126.57, 37.97] } },
      { type: 'Feature', properties: { name: '狗邪韓国', description: '朝鮮半島南部。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.04, 35.18] } },
      { type: 'Feature', properties: { name: '対馬国', description: '対馬。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.35, 34.40] } },
      { type: 'Feature', properties: { name: '壱岐国', description: '壱岐島。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.70, 33.78] } },
      { type: 'Feature', properties: { name: '末盧国', description: '佐賀県唐津市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.97, 33.45] } },
      { type: 'Feature', properties: { name: '伊都国', description: '福岡県糸島市。放射説の基点。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
      { type: 'Feature', properties: { name: '奴国', description: '福岡市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.40, 33.59] } },
      { type: 'Feature', properties: { name: '不弥国', description: '福岡県。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.47, 33.53] } },
      { type: 'Feature', properties: { name: '投馬国', description: '伊都国から南へ。福岡県八女付近。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [130.56, 33.21] } },
      { type: 'Feature', properties: { name: '邪馬台国', description: '伊都国から南へ。福岡県みやま市（筑後山門）付近。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [130.48, 33.15] } },
    ]
  },
  {
    'auther_name': 'Furuta Takehiko',
    'article_url': 'https://ja.wikipedia.org/wiki/古田武彦',
    'article_title': '「邪馬壱国」九州王朝説',
    'summary': '古田武彦による説。文献批判に基づき「邪馬壱国」と呼び、筑前（福岡県北部）を王朝の拠点と見なしました。',
    'theory': 'Kyushu',
    features: [
      { type: 'Feature', properties: { name: '帯方郡', description: '行程の出発点。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [126.57, 37.97] } },
      { type: 'Feature', properties: { name: '狗邪韓国', description: '朝鮮半島南部。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.04, 35.18] } },
      { type: 'Feature', properties: { name: '対馬国', description: '対馬。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.35, 34.40] } },
      { type: 'Feature', properties: { name: '壱岐国', description: '壱岐島。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.70, 33.78] } },
      { type: 'Feature', properties: { name: '末盧国', description: '佐賀県唐津市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.97, 33.45] } },
      { type: 'Feature', properties: { name: '伊都国', description: '福岡県糸島市。軍事・外交の要衝。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
      { type: 'Feature', properties: { name: '奴国', description: '福岡市博多。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.40, 33.59] } },
      { type: 'Feature', properties: { name: '不弥国', description: '福岡県宇美・穂波付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.60, 33.60] } },
      { type: 'Feature', properties: { name: '投馬国', description: '福岡県宗像・香椎付近。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [130.43, 33.65] } },
      { type: 'Feature', properties: { name: '邪馬台国', description: '博多湾岸、現在の福岡市博多区・中央区付近を中枢とする説。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [130.41, 33.58] } },
    ]
  }
];

const minor_theory_points = [
  {
    'auther_name': 'Ryozou Kondo',
    'article_url': 'https://ja.wikipedia.org/wiki/邪馬台国四国説',
    'article_title': '邪馬台国阿波説',
    'summary': '近藤良三らによって提唱された四国説。魏志倭人伝の「南至（南へ行く）」という記述を、瀬戸内海を東へ進む航路（当時は南と認識されていた可能性）と解釈し、徳島県（阿波）に比定します。',
    'theory': 'Shikoku',
    features: [
      { type: 'Feature', properties: { name: '帯方郡', description: '行程の出発点。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [126.57, 37.97] } },
      { type: 'Feature', properties: { name: '狗邪韓国', description: '朝鮮半島南部。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.04, 35.18] } },
      { type: 'Feature', properties: { name: '対馬国', description: '対馬。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.35, 34.40] } },
      { type: 'Feature', properties: { name: '壱岐国', description: '壱岐島。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.70, 33.78] } },
      { type: 'Feature', properties: { name: '末盧国', description: '佐賀県唐津市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.97, 33.45] } },
      { type: 'Feature', properties: { name: '伊都国', description: '福岡県糸島市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
      { type: 'Feature', properties: { name: '奴国', description: '福岡市。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.40, 33.59] } },
      { type: 'Feature', properties: { name: '不弥国', description: '福岡県。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.47, 33.53] } },
      { type: 'Feature', properties: { name: '投馬国', description: '四国説。香川県（讃岐）付近。', type: 'point', theory: 'Shikoku' }, geometry: { type: 'Point', coordinates: [134.04, 34.34] } },
      { type: 'Feature', properties: { name: '邪馬台国', description: '四国説。徳島県吉野川流域（阿波）付近。', type: 'point', theory: 'Shikoku' }, geometry: { type: 'Point', coordinates: [134.45, 34.05] } },
    ]
  },
  {
    'auther_name': 'Hyuga-Usa Proponents',
    'article_url': 'https://ja.wikipedia.org/wiki/邪馬台国九州説',
    'article_title': '東部九州（宮崎・大分）説',
    'summary': '邪馬台国を日向（宮崎県）または宇佐（大分県）とする説。記紀神話の天孫降臨の地との関連性を重視します。',
    'theory': 'East-Kyushu',
    features: [
      { type: 'Feature', properties: { name: '伊都国', description: '共通比定地。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
      { type: 'Feature', properties: { name: '投馬国', description: '東部九州説。大分県宇佐付近。', type: 'point', theory: 'East-Kyushu' }, geometry: { type: 'Point', coordinates: [131.35, 33.53] } },
      { type: 'Feature', properties: { name: '邪馬台国', description: '東部九州説。宮崎県西都市（西都原古墳群付近）。', type: 'point', theory: 'East-Kyushu' }, geometry: { type: 'Point', coordinates: [131.41, 32.11] } },
    ]
  },
  {
    'auther_name': 'Hokuriku Theory group',
    'article_url': 'https://ja.wikipedia.org/wiki/邪馬台国',
    'article_title': '北陸（越前）説',
    'summary': '不弥国からさらに日本海側を東進したとする説。福井県の平野部を邪馬台国に比定します。',
    'theory': 'Hokuriku',
    features: [
      { type: 'Feature', properties: { name: '伊都国', description: '共通比定地。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
      { type: 'Feature', properties: { name: '投馬国', description: '北陸説。出雲（島根県）付近。', type: 'point', theory: 'Hokuriku' }, geometry: { type: 'Point', coordinates: [133.05, 35.47] } },
      { type: 'Feature', properties: { name: '邪馬台国', description: '北陸説。福井県（越前・九頭竜川流域）付近。', type: 'point', theory: 'Hokuriku' }, geometry: { type: 'Point', coordinates: [136.22, 36.06] } },
    ]
  }
];

// 伊都国までの共通地点（merged_points の Common を流用）
const commonPointsUpToIto = (() => {
  const feats = merged_points[0]?.features?.filter((f: any) => f.geometry?.type === 'Point') ?? [];
  const idx = feats.findIndex((f: any) => f.properties?.name === '伊都国');
  return idx >= 0 ? feats.slice(0, idx + 1) : feats;
})();

const THEORY_TABS: { id: string; label: string }[] = [
  { id: 'Kyushu', label: '九州説' },
  { id: 'Kinai', label: '畿内説' },
  { id: 'Shikoku', label: '四国説' },
  { id: 'East-Kyushu', label: '東部九州説' },
  { id: 'Hokuriku', label: '北陸説' },
];

const THEORY_COLORS: Record<string, string> = {
  Kyushu: '#d95f06',
  Kinai: '#1b9e77',
  Shikoku: '#9467bd',
  'East-Kyushu': '#8dd3c7',
  Hokuriku: '#b15928',
};

const mapContainerStyle = {
  width: '100%',
  height: '60vh',
  maxHeight: '500px',
  margin: 0,
};
const center = { lat: 34.5, lng: 133.5 };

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

const toLatLng = (coords: [number, number]) => ({ lat: coords[1], lng: coords[0] });

const JourneySection: React.FC = () => {
  const [theory, setTheory] = useState<string>('Kyushu');
  const [scholarIndex, setScholarIndex] = useState(0);
  const [selected, setSelected] = useState<any>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<google.maps.Map | null>(null);
  const routePolylineRef = useRef<google.maps.Polyline | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const labelOverlaysRef = useRef<google.maps.OverlayView[]>([]);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);

  const theoryNorm = (t: string) => (t === 'kinai' ? 'Kinai' : t);
  const allEntries = [...merged_points, ...minor_theory_points] as MergedPoint[];
  const scholars = allEntries.filter(p => theoryNorm(p.theory) === theory);
  const currentScholar = scholars[scholarIndex] ?? scholars[0];

  // 伊都国まで Common を流用: 先頭が帯方郡でなければ共通地点を前に付ける
  const points = (() => {
    if (!currentScholar) return [];
    const raw = currentScholar.features.filter((f: any) => f.geometry?.type === 'Point');
    if (raw.length === 0) return [];
    const firstName = raw[0]?.properties?.name;
    if (firstName === '帯方郡') return raw;
    if (firstName === '伊都国') return [...commonPointsUpToIto, ...raw.slice(1)];
    return [...commonPointsUpToIto, ...raw];
  })();
  const routePath = points.map((f: any) => toLatLng(f.geometry.coordinates));

  useEffect(() => {
    setScholarIndex(0);
  }, [theory]);

  const drawRouteAndMarkers = useCallback((map: google.maps.Map) => {
    if (typeof google === 'undefined' || !currentScholar) return;
    const g = google.maps;

    if (routePolylineRef.current) {
      routePolylineRef.current.setMap(null);
      routePolylineRef.current = null;
    }
    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];
    labelOverlaysRef.current.forEach(o => o.setMap(null));
    labelOverlaysRef.current = [];
    infoWindowRef.current?.close();

    const theoryId = theoryNorm(currentScholar.theory);
    const routeColor = THEORY_COLORS[theoryId] ?? '#666';

    if (routePath.length > 1) {
      routePolylineRef.current = new g.Polyline({
        path: routePath,
        strokeColor: routeColor,
        strokeOpacity: 1,
        strokeWeight: 5,
        geodesic: true,
        map,
      });
    }

    if (!infoWindowRef.current) {
      infoWindowRef.current = new g.InfoWindow();
      infoWindowRef.current.addListener('closeclick', () => setSelected(null));
    }
    const infoWindow = infoWindowRef.current;

    points.forEach((f: any) => {
      const pos = toLatLng(f.geometry.coordinates);
      const t = f.properties.theory;
      const isTheoryPoint = t && t !== 'Common';
      const fillColor = t ? (THEORY_COLORS[theoryNorm(t)] ?? '#666') : '#666';
      const labelColor = fillColor === '#666' ? '#444' : fillColor;

      const labelOverlay = createLabelOverlay(pos, f.properties.name, labelColor);
      labelOverlay.setMap(map);
      labelOverlaysRef.current.push(labelOverlay);

      const marker = new g.Marker({
        map,
        position: pos,
        icon: {
          path: isTheoryPoint ? g.SymbolPath.BACKWARD_CLOSED_ARROW : g.SymbolPath.CIRCLE,
          scale: 7,
          fillColor,
          fillOpacity: 1,
          strokeWeight: 1,
          strokeColor: '#fff',
        },
      });
      marker.addListener('click', () => {
        setSelected(f);
        infoWindow.setContent(
          `<div style="min-width:180px">
            <h3 style="font-weight:bold;font-size:1.125rem;margin-bottom:0.25rem">${f.properties.name}</h3>
            <p style="font-size:0.875rem;color:#444">${f.properties.description || ''}</p>
          </div>`
        );
        infoWindow.open(map, marker);
      });
      markersRef.current.push(marker);
    });
  }, [currentScholar, routePath, points, theory]);

  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    drawRouteAndMarkers(mapRef.current);
    return () => {
      if (routePolylineRef.current) {
        routePolylineRef.current.setMap(null);
        routePolylineRef.current = null;
      }
      markersRef.current.forEach(m => m.setMap(null));
      markersRef.current = [];
      labelOverlaysRef.current.forEach(o => o.setMap(null));
      labelOverlaysRef.current = [];
      infoWindowRef.current?.close();
    };
  }, [mapReady, scholarIndex, theory, drawRouteAndMarkers]);

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-[#8A6F60] mb-4 text-center">行程の謎：『魏志倭人伝』を地図で読む</h2>
      <p className="text-lg leading-relaxed mb-6 text-center max-w-3xl mx-auto">
        『魏志倭人伝』には、朝鮮半島の帯方郡から邪馬台国への道のりが記されています。下のタブで説・学者を選び、それぞれのルートを地図で確認できます。
      </p>

      <div className="flex justify-center flex-wrap gap-2 mb-4">
        {THEORY_TABS.map(({ id, label }) => {
          const color = THEORY_COLORS[id] ?? '#666';
          const active = theory === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTheory(id)}
              className="px-4 py-2 text-sm font-medium rounded-lg border transition"
              style={{
                backgroundColor: active ? `${color}20` : 'white',
                borderColor: active ? color : '#e5e7eb',
                color: active ? color : '#374151',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {scholars.length > 0 && (
        <div className="flex justify-center flex-wrap gap-2 mb-4">
          {scholars.map((s, i) => (
            <button
              key={`${s.auther_name}-${i}`}
              type="button"
              onClick={() => setScholarIndex(i)}
              className={`px-4 py-2 text-sm font-medium rounded-lg border transition ${scholarIndex === i ? 'bg-[#8A6F60]/20 border-[#8A6F60] text-[#8A6F60]' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              {s.auther_name}
            </button>
          ))}
        </div>
      )}

      <div className="bg-white/50 p-4 rounded-xl shadow-sm flex gap-4 flex-col md:flex-row">
        <div className="flex-1 min-w-0" style={{ height: '60vh', minHeight: '400px' }}>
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
                  drawRouteAndMarkers(map);
                  setMapReady(true);
                }, 150);
              }}
              onUnmount={() => {
                mapRef.current = null;
                setMapReady(false);
                if (routePolylineRef.current) {
                  routePolylineRef.current.setMap(null);
                  routePolylineRef.current = null;
                }
                markersRef.current.forEach(m => m.setMap(null));
                markersRef.current = [];
                labelOverlaysRef.current.forEach(o => o.setMap(null));
                labelOverlaysRef.current = [];
                infoWindowRef.current?.close();
              }}
              options={{
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
                gestureHandling: 'greedy',
                mapTypeId: 'roadmap',
              }}
            />
          </LoadScript>
        </div>
        <div className="w-full md:w-72 flex-shrink-0 bg-white/80 rounded-lg p-4 border border-stone-100">
          {currentScholar ? (
            <>
              <h3 className="font-bold text-[#8A6F60] mb-2">{currentScholar.article_title}</h3>
              <p className="text-sm text-stone-600 mb-2">
                <a href={currentScholar.article_url} target="_blank" rel="noopener noreferrer" className="text-[#8A6F60] hover:underline">
                  {currentScholar.auther_name}
                </a>
              </p>
              <p className="text-stone-700 text-sm leading-relaxed">{currentScholar.summary}</p>
            </>
          ) : (
            <p className="text-stone-500 text-sm">説を選択すると概要が表示されます。</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <a
          href="https://www.yoshinogari.jp/ym/topics/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-stone-100 text-[#8A6F60] font-medium shadow-sm hover:bg-stone-200 transition"
        >
          魏志倭人伝を読む : 弥生ミュージアム様ページリンク
          <span className="text-sm" aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
};

export default JourneySection;
