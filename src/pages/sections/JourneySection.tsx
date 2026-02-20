import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

const routeData = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { name: '帯方郡', description: '行程の出発点。現在の北朝鮮・ソウル付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [126.57, 37.97] } },
    { type: 'Feature', properties: { name: '狗邪韓国', description: '朝鮮半島南部、現在の釜山付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.04, 35.18] } },
    { type: 'Feature', properties: { name: '対馬国', description: '対馬。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.35, 34.40] } },
    { type: 'Feature', properties: { name: '壱岐国', description: '壱岐島。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.70, 33.78] } },
    { type: 'Feature', properties: { name: '末盧国', description: '九州北部、現在の佐賀県唐津市付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [129.97, 33.45] } },
    { type: 'Feature', properties: { name: '伊都国', description: '九州北部、現在の福岡県糸島市付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.22, 33.55] } },
    { type: 'Feature', properties: { name: '奴国', description: '九州北部、現在の福岡市博多区付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.40, 33.59] } },
    { type: 'Feature', properties: { name: '不弥国', description: '九州北部、現在の福岡県春日市付近。', type: 'point', theory: 'Common' }, geometry: { type: 'Point', coordinates: [130.47, 33.53] } },
    { type: 'Feature', properties: { name: '投馬国(九州説)', description: '九州説での投馬国。福岡県大宰府付近。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [130.53, 33.52] } },
    { type: 'Feature', properties: { name: '投馬国(畿内説)', description: '畿内説での投馬国。岡山県付近。', type: 'point', theory: 'Kinai' }, geometry: { type: 'Point', coordinates: [133.92, 34.66] } },
    { type: 'Feature', properties: { name: '邪馬台国(九州説)', description: '九州説での邪馬台国。福岡県朝倉市付近。', type: 'point', theory: 'Kyushu' }, geometry: { type: 'Point', coordinates: [130.70, 33.30] } },
    { type: 'Feature', properties: { name: '邪馬台国(畿内説)', description: '畿内説での邪馬台国。奈良県桜井市付近。', type: 'point', theory: 'Kinai' }, geometry: { type: 'Point', coordinates: [135.84, 34.53] } },
    { type: 'Feature', properties: { name: '国(畿内説)', description: '良県桜井市付近。', type: 'point', theory: 'Kinai' }, geometry: { type: 'Point', coordinates: [135.90, 34.70] } },
    { type: 'Feature', properties: { name: '共通ルート', type: 'line', theory: 'Common' }, geometry: { type: 'LineString', coordinates: [[126.57, 37.97], [129.04, 35.18], [129.35, 34.40], [129.70, 33.78], [129.97, 33.45], [130.22, 33.55], [130.40, 33.59], [130.47, 33.53]] } },
    { type: 'Feature', properties: { name: '九州説ルート', type: 'line', theory: 'Kyushu' }, geometry: { type: 'LineString', coordinates: [[130.47, 33.53], [130.53, 33.52], [130.70, 33.30]] } },
    { type: 'Feature', properties: { name: '畿内説ルート', type: 'line', theory: 'Kinai' }, geometry: { type: 'LineString', coordinates: [[130.47, 33.53], [133.92, 34.66], [135.84, 34.53]] } },
  ],
};

const mapContainerStyle = {
  width: '100%',
  height: '60vh',
  maxHeight: '500px',
  margin: '0 auto' as const,
};
const center = { lat: 34.5, lng: 133.5 };

/** マーカー位置の上にラベルを表示（アイコンと重ならないよう十分な余白） */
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
      this.div.style.top = (point.y - 28) + 'px'; // アイコンと重ならないよう上に十分オフセット
    }
    onRemove() {
      if (this.div?.parentNode) this.div.parentNode.removeChild(this.div);
      this.div = null;
    }
  }
  return new LabelOverlay(position, text, color);
}

const JourneySection: React.FC = () => {
  const [theory, setTheory] = useState<'Kyushu' | 'Kinai'>('Kyushu');
  const [selected, setSelected] = useState<any>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<google.maps.Map | null>(null);
  const commonPolylineRef = useRef<google.maps.Polyline | null>(null);
  const theoryPolylineRef = useRef<google.maps.Polyline | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const labelOverlaysRef = useRef<google.maps.OverlayView[]>([]);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const theoryRef = useRef(theory);
  theoryRef.current = theory;

  // 開発時のみ: リロードで新しいコードが読まれているか確認用（コンソールに表示）
  useEffect(() => {
    if (import.meta.env.DEV) {
      console.log('[行程の謎] 表示時刻:', new Date().toLocaleTimeString('ja-JP'));
    }
  }, []);

  const commonLine = routeData.features.find((f: any) => f.properties.theory === 'Common' && f.properties.type === 'line');
  const theoryLine = routeData.features.find((f: any) => f.properties.theory === theory && f.properties.type === 'line');

  const theoryOrder = theory === 'Kyushu'
    ? ['帯方郡', '狗邪韓国', '対馬国', '壱岐国', '末盧国', '伊都国', '奴国', '不弥国', '投馬国(九州説)', '邪馬台国(九州説)']
    : ['帯方郡', '狗邪韓国', '対馬国', '壱岐国', '末盧国', '伊都国', '奴国', '不弥国', '投馬国(畿内説)', '邪馬台国(畿内説)'];
  const allPoints = [
    ...theoryOrder.map((name: string) => routeData.features.find((f: any) => f.geometry.type === 'Point' && f.properties.name === name)),
  ].filter(Boolean);

  const toLatLng = (coords: [number, number]) => ({ lat: coords[1], lng: coords[0] });
  const commonPath = commonLine ? (commonLine.geometry.coordinates as [number, number][]).map(toLatLng) : [];
  const theoryPath = theoryLine ? (theoryLine.geometry.coordinates as [number, number][]).map(toLatLng) : [];

  const drawPolylines = useCallback((map: google.maps.Map) => {
    if (typeof google === 'undefined') return;
    if (commonPolylineRef.current) {
      commonPolylineRef.current.setMap(null);
      commonPolylineRef.current = null;
    }
    if (theoryPolylineRef.current) {
      theoryPolylineRef.current.setMap(null);
      theoryPolylineRef.current = null;
    }
    if (commonPath.length > 1) {
      commonPolylineRef.current = new google.maps.Polyline({
        path: commonPath,
        strokeColor: '#666',
        strokeOpacity: 1,
        strokeWeight: 4,
        geodesic: true,
        map,
        zIndex: 1,
      });
    }
    if (theoryPath.length > 1) {
      theoryPolylineRef.current = new google.maps.Polyline({
        path: theoryPath,
        strokeColor: theory === 'Kyushu' ? '#d95f06' : '#1b9e77',
        strokeOpacity: 1,
        strokeWeight: 5,
        geodesic: true,
        map,
        zIndex: 2,
      });
    }
  }, [commonPath, theoryPath, theory]);

  useEffect(() => {
    const map = mapRef.current;
    if (map && scriptLoaded) drawPolylines(map);
  }, [scriptLoaded, drawPolylines]);

  // マーカー作成ロジック（onLoad と theory 変更の両方から呼ぶ）
  const createMarkers = useCallback((map: google.maps.Map) => {
    if (typeof google === 'undefined') return;
    const g = google.maps;
    const currentTheory = theoryRef.current;
    const order = currentTheory === 'Kyushu'
      ? ['帯方郡', '狗邪韓国', '対馬国', '壱岐国', '末盧国', '伊都国', '奴国', '伊都国', '不弥国', '投馬国(九州説)', '邪馬台国(九州説)']
      : ['帯方郡', '狗邪韓国', '対馬国', '壱岐国', '末盧国', '伊都国', '奴国', '伊都国', '不弥国', '投馬国(畿内説)', '邪馬台国(畿内説)'];
    const points = order
      .map((name: string) => routeData.features.find((f: any) => f.geometry.type === 'Point' && f.properties.name === name))
      .filter(Boolean);

    setSelected(null);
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

    points.forEach((f: any) => {
      const pos = toLatLng(f.geometry.coordinates as [number, number]);
      const isTheory = f.properties.theory === 'Kyushu' || f.properties.theory === 'Kinai';
      const fillColor = f.properties.theory === 'Kyushu' ? '#d95f06' : f.properties.theory === 'Kinai' ? '#1b9e77' : '#666';
      const labelColor = f.properties.theory === 'Kyushu' ? '#d95f06' : f.properties.theory === 'Kinai' ? '#1b9e77' : '#444';
      const labelOverlay = createLabelOverlay(pos, f.properties.name, labelColor);
      labelOverlay.setMap(map);
      labelOverlaysRef.current.push(labelOverlay);

      const marker = new g.Marker({
        map,
        position: pos,
        icon: {
          path: isTheory ? g.SymbolPath.BACKWARD_CLOSED_ARROW : g.SymbolPath.CIRCLE,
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
  }, []);

  // 初回: 地図 onLoad 内で遅延してマーカー作成（useEffect より確実に表示される）
  // 説切り替え: theory 変更でマーカー再作成
  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    const map = mapRef.current;
    createMarkers(map);
    return () => {
      markersRef.current.forEach(m => m.setMap(null));
      markersRef.current = [];
      labelOverlaysRef.current.forEach(o => o.setMap(null));
      labelOverlaysRef.current = [];
      infoWindowRef.current?.close();
    };
  }, [mapReady, theory, createMarkers]);

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-[#8A6F60] mb-4 text-center">行程の謎：『魏志倭人伝』を地図で読む</h2>
      <p className="text-lg leading-relaxed mb-6 text-center max-w-3xl mx-auto">
        『魏志倭人伝』には、朝鮮半島の帯方郡から邪馬台国への道のりが記されています。しかし、その記述は曖昧で、特に距離の単位「里」の解釈（短里説 vs 長里説）や方角の記述が、九州説と畿内説の大きな分岐点となっています。下のボタンで説を切り替え、それぞれのルートがどのように描かれるかを確認してみましょう。
      </p>
      <div className="flex justify-center mb-6">
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button type="button" onClick={() => setTheory('Kyushu')} className={`theory-toggle px-6 py-3 text-sm font-medium bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 ${theory === 'Kyushu' ? 'active' : ''}`}>
            九州説ルート
          </button>
          <button type="button" onClick={() => setTheory('Kinai')} className={`theory-toggle px-6 py-3 text-sm font-medium bg-white border border-gray-200 rounded-r-lg hover:bg-gray-100 ${theory === 'Kinai' ? 'active' : ''}`}>
            畿内説ルート
          </button>
        </div>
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
              // 初回表示でマーカーが描画されるよう、地図描画後に遅延して実行
              setTimeout(() => {
                drawPolylines(map);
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
              if (commonPolylineRef.current) {
                commonPolylineRef.current.setMap(null);
                commonPolylineRef.current = null;
              }
              if (theoryPolylineRef.current) {
                theoryPolylineRef.current.setMap(null);
                theoryPolylineRef.current = null;
              }
            }}
            options={{
              streetViewControl: false,
              mapTypeControl: false,
              fullscreenControl: false,
              gestureHandling: 'greedy',
              mapTypeId: 'roadmap',
            }}
          >
            {/* マーカーは useEffect 内でネイティブ google.maps.Marker として描画（デフォルトピンが出ないように） */}
          </GoogleMap>
        </LoadScript>
      </div>
    </div>
  );
};

export default JourneySection;
