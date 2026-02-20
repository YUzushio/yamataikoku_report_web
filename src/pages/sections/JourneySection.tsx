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
  const [theory, setTheory] = useState<'Kyushu' | 'Kinai'>('Kyushu');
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
  const scholars = merged_points.filter(p => theoryNorm(p.theory) === theory);
  const currentScholar = scholars[scholarIndex] ?? scholars[0];
  const points = currentScholar ? currentScholar.features.filter((f: any) => f.geometry.type === 'Point') : [];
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

    const isKyushu = theoryNorm(currentScholar.theory) === 'Kyushu';
    const routeColor = isKyushu ? '#d95f06' : '#1b9e77';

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
      const isTheoryPoint = f.properties.theory === 'Kyushu' || f.properties.theory === 'Kinai';
      const fillColor = f.properties.theory === 'Kyushu' ? '#d95f06' : f.properties.theory === 'Kinai' ? '#1b9e77' : '#666';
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

      <div className="flex justify-center mb-4">
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button
            type="button"
            onClick={() => setTheory('Kyushu')}
            className={`px-6 py-3 text-sm font-medium bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 ${theory === 'Kyushu' ? 'bg-[#d95f06]/10 border-[#d95f06] text-[#d95f06]' : ''}`}
          >
            九州説ルート
          </button>
          <button
            type="button"
            onClick={() => setTheory('Kinai')}
            className={`px-6 py-3 text-sm font-medium bg-white border border-gray-200 rounded-r-lg hover:bg-gray-100 ${theory === 'Kinai' ? 'bg-[#1b9e77]/10 border-[#1b9e77] text-[#1b9e77]' : ''}`}
          >
            畿内説ルート
          </button>
        </div>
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
    </div>
  );
};

export default JourneySection;
