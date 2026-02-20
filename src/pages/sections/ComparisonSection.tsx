import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

const artifactData = [
  { name: '加茂岩倉遺跡', type: 'dotaku', desc: '39個の銅鐸が出土。', coords: [132.96, 35.35] },
  { name: '荒神谷遺跡', type: 'dohoko', desc: '大量の銅剣・銅矛・銅戈が出土。', coords: [132.89, 35.33] },
  { name: '平原遺跡', type: 'dokyo', desc: '大型内行花文鏡など多数の鏡が出土。', coords: [130.22, 33.55] },
  { name: '黒塚古墳', type: 'dokyo', desc: '33面の三角縁神獣鏡が出土。', coords: [135.82, 34.57] },
  { name: '箸墓古墳', type: 'dokyo', desc: '卑弥呼の墓説。周辺から鏡が出土。', coords: [135.84, 34.53] },
  { name: '吉野ヶ里遺跡', type: 'dohoko', desc: '九州の有力な環濠集落。', coords: [130.38, 33.32] },
  { name: '桜ヶ丘遺跡', type: 'dotaku', desc: '14個の銅鐸が出土。', coords: [134.57, 35.18] },
  { name: '須玖岡本遺跡', type: 'dohoko', desc: '奴国の中心地。多数の青銅器工房跡。', coords: [130.43, 33.53] },
  { name: '椿井大塚山古墳', type: 'dokyo', desc: '多数の三角縁神獣鏡が出土。', coords: [135.79, 34.80] },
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

const ComparisonSection: React.FC = () => {
  const [visibleTypes, setVisibleTypes] = useState(['dohoko', 'dotaku', 'dokyo']);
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
    const filtered = artifactData.filter(a => visibleTypes.includes(a.type));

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
          `<div style="min-width:180px">
            <h3 style="font-weight:bold;font-size:1.125rem;margin-bottom:0.25rem">${a.name}</h3>
            <p style="font-size:0.875rem;color:#444">${a.desc}</p>
          </div>`
        );
        infoWindow.open(map, marker);
      });
      markersRef.current.push(marker);
    });
  }, [visibleTypes]);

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
  }, [mapReady, visibleTypes, createMarkers]);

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
