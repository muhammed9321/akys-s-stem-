import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';


// ============================================================================
// DİNAMİK SİBER NEON İKON FONKSİYONU
// ============================================================================
const createDynamicIncidentIcon = (colorClass) => {
  let hexColor = '#ef4444'; // Varsayılan Kırmızı (Enkaz)
  let bgClass = 'bg-red-500';

  if (colorClass.includes('orange')) {
    hexColor = '#f97316'; // Turuncu (Yangın)
    bgClass = 'bg-orange-500';
  } else if (colorClass.includes('yellow')) {
    hexColor = '#eab308'; // Sarı (Lojistik)
    bgClass = 'bg-yellow-500';
  }

  return L.divIcon({
    className: `custom-neon-incident-${hexColor.replace('#', '')}`,
    html: `
      <div class="relative flex items-center justify-center h-4 w-4">
        <span class="absolute inline-flex h-full w-full rounded-full ${bgClass} opacity-75 animate-ping"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 ${bgClass} border border-white/40" style="box-shadow: 0 0 12px ${hexColor};"></span>
      </div>
    `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8]
  });
};

// 🔵 Koordinasyon Merkezleri İçin Şık Siber Turkuaz Nokta (Sabit)
const centerIcon = L.divIcon({
  className: 'custom-neon-center',
  html: `
    <div class="relative flex items-center justify-center h-4 w-4">
      <span class="absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-40 animate-pulse"></span>
      <span class="relative inline-flex rounded-full h-3 w-3 bg-cyan-400 border border-cyan-200/50 shadow-[0_0_12px_#22d3ee]"></span>
    </div>
  `,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8]
});

function RecenterMap({ lat, lng, zoom }) {
  const map = useMap();
  if (lat && lng) {
    map.setView([lat, lng], zoom);
  }
  return null;
}

export default function App() {
  // Canlı Saat ve Tarih State'leri
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
   
     

   
  

  // 25 Ana Afet Koordinasyon Merkezi (Türkiye Geneli)
  const [coordinationCenters] = useState([
    { id: 101, name: "Ankara Ana Komuta", region: "İç Anadolu", lat: 39.9334, lng: 32.8597, status: "Merkez" },
    { id: 102, name: "İstanbul Bölge Üssü", region: "Marmara", lat: 41.0082, lng: 28.9784, status: "Aktif" },
    { id: 103, name: "Bursa Afet Koor.", region: "Marmara", lat: 40.1885, lng: 29.0610, status: "Aktif" },
    { id: 104, name: "İzmir Lojistik M.", region: "Ege", lat: 38.4237, lng: 27.1428, status: "Aktif" },
    { id: 105, name: "Antalya Afet Yön.", region: "Akdeniz", lat: 36.8969, lng: 30.7133, status: "Aktif" },
    { id: 106, name: "Adana Bölge Deposu", region: "Akdeniz", lat: 36.9914, lng: 35.3308, status: "Aktif" },
    { id: 107, name: "Hatay Lojistik Üssü", region: "Akdeniz", lat: 36.2021, lng: 36.1606, status: "Kritik" },
    { id: 108, name: "Gaziantep Afet M.", region: "Güneydoğu", lat: 37.0662, lng: 37.3833, status: "Aktif" },
    { id: 109, name: "Diyarbakır Koor.", region: "Güneydoğu", lat: 37.9144, lng: 40.2306, status: "Aktif" },
    { id: 110, name: "Şanlıurfa Bölge D.", region: "Güneydoğu", lat: 37.1591, lng: 38.7969, status: "Aktif" },
    { id: 111, name: "Van Lojistik Mer.", region: "Doğu An.", lat: 38.5012, lng: 43.3730, status: "Aktif" },
    { id: 112, name: "Erzurum Afet Yön.", region: "Doğu An.", lat: 39.9056, lng: 41.2658, status: "Aktif" },
    { id: 113, name: "Malatya Koordinasyon", region: "Doğu An.", lat: 38.3552, lng: 38.3093, status: "Kritik" },
    { id: 114, name: "Kahramanmaraş Depo", region: "Akdeniz", lat: 37.5858, lng: 36.9371, status: "Kritik" },
    { id: 115, name: "Trabzon Bölge Dep.", region: "Karadeniz", lat: 41.0027, lng: 39.7168, status: "Aktif" },
    { id: 116, name: "Samsun Lojistik Ü.", region: "Karadeniz", lat: 41.2928, lng: 36.3313, status: "Aktif" },
    { id: 117, name: "Sivas Afet Koor.", region: "İç Anadolu", lat: 39.7505, lng: 37.0150, status: "Aktif" },
    { id: 118, name: "Kayseri Lojistik D.", region: "İç Anadolu", lat: 38.7205, lng: 35.4826, status: "Aktif" },
    { id: 119, name: "Konya Bölge Mer.", region: "İç Anadolu", lat: 37.8746, lng: 32.4932, status: "Aktif" },
    { id: 120, name: "Mersin Liman Loj.", region: "Akdeniz", lat: 36.8121, lng: 34.6415, status: "Aktif" },
    { id: 121, name: "Tekirdağ Bölge D.", region: "Marmara", lat: 40.9780, lng: 27.5110, status: "Aktif" },
    { id: 122, name: "Sakarya Afet Yön.", region: "Marmara", lat: 40.7569, lng: 30.3783, status: "Aktif" },
    { id: 123, name: "Zonguldak Lojistik", region: "Karadeniz", lat: 41.4513, lng: 31.7944, status: "Aktif" },
    { id: 124, name: "Mardin Koordinasyon", region: "Güneydoğu", lat: 37.3129, lng: 40.7350, status: "Aktif" },
    { id: 125, name: "Kars Afet Deposu", region: "Doğu An.", lat: 40.6013, lng: 43.0949, status: "Aktif" }
  ]);

  // Canlı İhbar Havuzu
  const [incidents, setIncidents] = useState([
    { id: 1, type: 'ENKAZ', title: 'Bursa Merkez, 402. Sokak', desc: 'Ses alındı, acil arama kurtarma ekibi bekleniyor.', time: 'Az önce', lat: 40.1885, lng: 29.0610, color: 'border-red-500/40 bg-red-950/10 text-red-400' },
    { id: 2, type: 'YANGIN', title: 'Hatay İskenderun Limanı', desc: 'Lojistik antrepoda yangın, kontrol altına alınmaya çalışılıyor.', time: '2 dk önce', lat: 36.5833, lng: 36.1667, color: 'border-orange-500/40 bg-orange-950/10 text-orange-400' },
    { id: 3, type: 'LOJİSTİK', title: 'Ankara Girişi Kavşağı', desc: 'Yoğun kar yağışı nedeniyle tedarik konvoyu yavaş ilerliyor.', time: '5 dk önce', lat: 39.9334, lng: 32.8597, color: 'border-yellow-500/40 bg-yellow-950/10 text-yellow-400' }
  ]);

  // Depo ve Saha Ekip Verileri
  const [depos] = useState([
    { name: 'Merkez Lojistik Deposu', location: 'Stadyum Alanı', pct: 85, color: 'bg-emerald-500', need: 'Yok', status: 'Stabil', statusColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
    { name: 'Çadırkent Geçici Depo', location: 'Sektör A-1', pct: 40, color: 'bg-orange-500', need: 'Çocuk Bezi, Isıtıcı', status: 'Kritik Eksik', statusColor: 'text-red-400 bg-red-500/10 border-red-500/20' },
    { name: 'Mobil Sahra Deposu', location: 'Hastane Yanı', pct: 15, color: 'bg-red-500', need: 'Serum, Tıbbi Maske', status: 'Tedarik Bekliyor', statusColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20' }
  ]);

  const [teams] = useState([
    { code: 'AK-04', name: 'AFAD Arama Kurtarma 4', loc: 'Sektör B-3', count: 12, status: 'Aktif Görevde', statusColor: 'bg-red-500/10 text-red-400 border-red-500/20' },
    { code: 'UM-02', name: 'UMKE Sağlık Grubu', loc: 'Merkez Sahra Has.', count: 8, status: 'Beklemede', statusColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { code: 'İTF-01', name: 'İtfaiye Timi 1', loc: 'Sanayi Mah.', count: 6, status: 'Yolda', statusColor: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' }
  ]);

  const [activeMapCenter, setActiveMapCenter] = useState([38.9637, 35.2433]);
  const [mapZoom, setMapZoom] = useState(6);

  // 🕒 GERÇEK ZAMANLI SAAT VE TARİH ETKİSİ
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      
      // Saat formatı: 12:04:45
      setCurrentTime(now.toLocaleTimeString('tr-TR'));
      
      // Tarih formatı: 25 Mayıs Pazartesi
      setCurrentDate(now.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }));
    };

    updateClock(); // İlk açılışta hemen çalıştır
    const clockInterval = setInterval(updateClock, 1000); // Her saniye güncelle

    return () => clearInterval(clockInterval);
  }, []);

  // Otomatik Rastgele İhbar Üretici (Simülasyon)
  useEffect(() => {
    const incidentTemplates = [
      { type: 'ENKAZ', title: 'Kahramanmaraş Sektör C', desc: 'Isı tespit cihazları yapıda hareketlilik sinyali aldı.', color: 'border-red-500/40 bg-red-950/10 text-red-400', lat: 37.5858, lng: 36.9371 },
      { type: 'YANGIN', title: 'İzmir Alsancak Sahra Deposu', desc: 'Elektrik kontağı kaynaklı duman yayılımı müdahale başladı.', color: 'border-orange-500/40 bg-orange-950/10 text-orange-400', lat: 38.4237, lng: 27.1428 },
      { type: 'LOJİSTİK', title: 'Malatya Bağlantı Yolu', desc: 'Heyelan riski nedeniyle ana sevkiyat rotası askıya alındı.', color: 'border-yellow-500/40 bg-yellow-950/10 text-yellow-400', lat: 38.3552, lng: 38.3093 }
    ];

    const generateRandomIncident = () => {
      const randomTemplate = incidentTemplates[Math.floor(Math.random() * incidentTemplates.length)];
      const newIncident = {
        id: Date.now(),
        type: randomTemplate.type,
        title: `${randomTemplate.title} #${Math.floor(Math.random() * 900 + 100)}`,
        desc: randomTemplate.desc,
        time: 'Az önce',
        lat: randomTemplate.lat + (Math.random() - 0.5) * 0.05,
        lng: randomTemplate.lng + (Math.random() - 0.5) * 0.05,
        color: randomTemplate.color
      };

      setIncidents(prev => {
        const updated = [newIncident, ...prev];
        if (updated.length > 6) updated.pop();
        return updated;
      });
    };

    let timerId;
    const runSimulator = () => {
      const randomDelay = Math.floor(Math.random() * 8000) + 7000;
      timerId = setTimeout(() => {
        generateRandomIncident();
        runSimulator();
      }, randomDelay);
    };

    runSimulator();
    return () => clearTimeout(timerId);
  }, []);

  const handleResolve = (id) => {
    setIncidents(incidents.filter(inc => inc.id !== id));
  };

  const focusOnLocation = (lat, lng, zoomLevel = 12) => {
    setActiveMapCenter([lat, lng]);
    setMapZoom(zoomLevel);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#060b13] text-slate-200 font-sans overflow-hidden p-3 gap-3 box-border">
      
      {/* HEADER */}
      <header className="flex justify-between items-center bg-[#09111e] border border-blue-900/40 rounded-xl px-5 py-2 shadow-lg h-[65px]">
        <div className="flex items-center gap-3">
          <div className="text-red-500 text-2xl animate-pulse filter drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">📡</div>
          <div>
            <h1 className="text-base font-black tracking-widest text-white uppercase">AYS | ENTEGRE AFET KOMUTA MERKEZİ</h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide">Ulusal Koordinasyon Sistemi ve Canlı Operasyon Takibi</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <button 
            onClick={() => focusOnLocation(38.9637, 35.2433, 6)}
            className="bg-blue-950/60 hover:bg-blue-900/40 border border-blue-800/40 text-[10px] px-3 py-1 rounded-md text-blue-400 font-black tracking-wider uppercase transition-all"
          >
            🗺️ TÜRKİYE GENELİNE DÖN
          </button>
          
          <div className="flex items-center gap-2.5 border-l border-slate-800 pl-4">
            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse filter drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
            <div>
              <p className="text-emerald-400 font-black text-[11px] tracking-wide animate-pulse">SİSTEM ÇEVRİMİÇİ</p>
              <p className="text-slate-500 text-[10px]">Veri Akışı: Aktif</p>
            </div>
          </div>

          {/* SAKİNCE AKAN GERÇEK SAAT ALANI */}
          <div className="flex flex-col items-end border-l border-slate-800 pl-4 min-w-[110px]">
            <p className="text-blue-400 font-mono font-black text-xs tracking-wider tabular-nums">{currentTime || '00:00:00'}</p>
            <p className="text-slate-500 text-[9px] font-medium whitespace-nowrap">{currentDate || 'Yükleniyor...'}</p>
          </div>
             
        </div>
      </header>

      {/* SAYAÇ BARI */}
      <section className="grid grid-cols-5 gap-3 h-[80px]">
        {[
          { title: 'Kritik İhbarlar', val: incidents.length, sub: 'Aktif İhbar Akışı', icon: '⚠️', color: 'border-red-500/40 text-red-400' },
          { title: 'Sahadaki Personel', val: '142', sub: 'Toplam Görevli', icon: '👥', color: 'border-blue-500/40 text-blue-400' },
          { title: 'Aktif İş Makinesi', val: '18', sub: 'Sahada Aktif', icon: '🚜', color: 'border-orange-500/40 text-orange-400' },
          { title: 'Kritik Stok Eksikliği', val: '2 Depo', sub: 'Tedarik Bekliyor', icon: '📦', color: 'border-pink-500/40 text-pink-400' },
          { title: 'Çadır Doluluk', val: '%74', sub: 'Mevcut Doluluk Oranı', icon: '⛺', color: 'border-emerald-500/40 text-emerald-400' }
        ].map((card, i) => (
          <div key={i} className={`bg-[#09111e] border border-blue-900/30 border-l-4 ${card.color.split(' ')[0]} rounded-xl p-3 flex justify-between items-center shadow-lg`}>
            <div>
              <p className="text-[10px] text-slate-400 font-bold tracking-wide uppercase">{card.title}</p>
              <p className="text-xl font-black text-white mt-0.5">{card.val}</p>
              <p className={`text-[9px] font-medium mt-0.5 ${card.color.split('xl ')[1] || card.color.split(' ')[1]}`}>{card.sub}</p>
            </div>
            <div className="text-slate-700 text-2xl font-black select-none">{card.icon}</div>
          </div>
        ))}
      </section>

      {/* ANA PANEL ÇALIŞMA ALANI */}
      <main className="flex flex-1 gap-3 overflow-hidden h-[calc(100vh-200px)]">
        
        {/* SOL PANEL: KOORDİNASYON SİSTEMİ */}
        <div className="w-[230px] bg-[#09111e] border border-blue-900/40 rounded-xl p-3 flex flex-col h-full overflow-hidden shadow-2xl">
          <div className="border-b border-slate-800 pb-2 mb-2">
            <h3 className="text-[10px] font-black tracking-wider text-slate-300 uppercase">🏢 KOORDİNASYON SİSTEMİ</h3>
          </div>
          <div className="flex-1 overflow-y-auto flex flex-col gap-1 pr-0.5">
            {coordinationCenters.map((center) => (
              <div 
                key={center.id}
                onClick={() => focusOnLocation(center.lat, center.lng, 11)}
                className="bg-[#0c1626] border border-blue-900/20 hover:border-blue-500/50 rounded-lg p-2 flex justify-between items-center cursor-pointer transition-all"
              >
                <div className="overflow-hidden">
                  <p className="text-[10px] font-bold text-white truncate">{center.name}</p>
                  <p className="text-[8px] text-slate-500">Bölge: {center.region}</p>
                </div>
                <span className={`text-[7px] font-black px-1 py-0.5 rounded border uppercase ${
                  center.status === 'Merkez' ? 'bg-purple-950/60 text-purple-400 border-purple-800/40' :
                  center.status === 'Kritik' ? 'bg-red-950/60 text-red-400 border-red-800/40 animate-pulse' :
                  'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
                }`}>
                  {center.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ORTA BÖLGE: HARİTA VE TABLOLAR */}
        <div className="flex-1 flex flex-col gap-3 overflow-hidden h-full">
          
          {/* HARİTA */}
          <div className="flex-1 bg-[#09111e] border border-blue-900/40 rounded-xl relative overflow-hidden shadow-inner min-h-[250px]">
            <div className="absolute top-3 left-3 z-[1000] bg-[#09111e]/90 backdrop-blur border border-blue-800/60 px-3 py-1 rounded-lg text-[10px] font-black text-slate-200 tracking-wider shadow-md">
              🌐 ENTEGRE CBS DURUM HARİTASI
            </div>

            <MapContainer center={activeMapCenter} zoom={mapZoom} className="h-full w-full">
              <TileLayer
                attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              
              {coordinationCenters.map((center) => (
                <Marker key={center.id} position={[center.lat, center.lng]} icon={centerIcon}>
                  <Popup>
                    <div className="text-xs p-1 font-sans">
                      <h4 className="font-black text-blue-400 text-[11px] uppercase">{center.name}</h4>
                      <p className="text-slate-500 text-[9px] mt-0.5">Durum: <span className="text-emerald-400 font-bold">{center.status}</span></p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {incidents.map((inc) => (
                <Marker 
                  key={inc.id} 
                  position={[inc.lat, inc.lng]} 
                  icon={createDynamicIncidentIcon(inc.color)}
                >
                  <Popup>
                    <div className="text-xs p-1 font-sans">
                      <h4 className="font-black text-red-500 text-[11px] uppercase tracking-wide">{inc.type}</h4>
                      <p className="font-bold text-slate-900 mt-0.5">{inc.title}</p>
                      <p className="text-slate-600 text-[10px] mt-0.5 leading-normal">{inc.desc}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              <RecenterMap lat={activeMapCenter[0]} lng={activeMapCenter[1]} zoom={mapZoom} />
            </MapContainer>
          </div>

          {/* TABLOLAR */}
          <div className="grid grid-cols-2 gap-3 h-[200px] min-h-[200px]">
            
            {/* STOK DURUM TABLOSU */}
            <div className="bg-[#09111e] border border-blue-900/40 rounded-xl p-3 flex flex-col overflow-hidden">
              <h3 className="text-[11px] font-black tracking-wider text-slate-300 mb-2 uppercase">📦 DEPOLAR VE KRİTİK STOK DURUMU</h3>
              <div className="flex-1 overflow-y-auto text-[10px]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-slate-500 border-b border-slate-800 font-bold tracking-wider uppercase text-[9px]">
                      <th className="pb-1.5">Depo Adı / Konum</th>
                      <th className="pb-1.5 text-center">Doluluk</th>
                      <th className="pb-1.5">Kritik İhtiyaç</th>
                      <th className="pb-1.5 text-right">Durum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {depos.map((depo, i) => (
                      <tr key={i} className="hover:bg-blue-950/20 transition-colors">
                        <td className="py-2 pr-2">
                          <p className="font-bold text-slate-200">{depo.name}</p>
                          <p className="text-[9px] text-slate-500">📍 {depo.location}</p>
                        </td>
                        <td className="py-2 px-2">
                          <div className="flex items-center gap-2 justify-center">
                            <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                              <div className={`${depo.color} h-full rounded-full`} style={{ width: `${depo.pct}%` }}></div>
                            </div>
                            <span className="font-mono text-slate-400 font-bold">%{depo.pct}</span>
                          </div>
                        </td>
                        <td className="py-2 text-slate-300 font-medium">{depo.need}</td>
                        <td className="py-2 text-right">
                          <span className={`px-2 py-0.5 rounded-md text-[9px] font-black border uppercase tracking-wider ${depo.statusColor}`}>{depo.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* SAHA EKİPLERİ TABLOSU */}
            <div className="bg-[#09111e] border border-blue-900/40 rounded-xl p-3 flex flex-col overflow-hidden">
              <h3 className="text-[11px] font-black tracking-wider text-slate-300 mb-2 uppercase">👥 SAHA EKİPLERİNİN DURUMU</h3>
              <div className="flex-1 overflow-y-auto text-[10px]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-slate-500 border-b border-slate-800 font-bold tracking-wider uppercase text-[9px]">
                      <th className="pb-1.5">Ekip Kodu / Adı</th>
                      <th className="pb-1.5">Mevcut Konum</th>
                      <th className="pb-1.5 text-center">Personel</th>
                      <th className="pb-1.5 text-right">Durum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {teams.map((team, i) => (
                      <tr key={i} className="hover:bg-blue-950/20 transition-colors">
                        <td className="py-2">
                          <span className="text-blue-400 font-mono font-black mr-2 bg-blue-950/80 border border-blue-900/60 px-1.5 py-0.5 rounded text-[9px]">{team.code}</span>
                          <span className="font-bold text-slate-200">{team.name}</span>
                        </td>
                        <td className="py-2 text-slate-400">📍 {team.loc}</td>
                        <td className="py-2 text-center text-slate-200 font-bold">👥 {team.count} K.</td>
                        <td className="py-2 text-right">
                          <span className={`px-2 py-0.5 rounded-md border text-[9px] font-black uppercase tracking-wider ${team.statusColor}`}>{team.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>

        {/* SAĞ PANEL: CANLI İHBAR AKIŞI */}
        <div className="w-[280px] bg-[#09111e] border border-blue-900/40 rounded-xl p-3 flex flex-col h-full overflow-hidden shadow-2xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
            <h3 className="text-[11px] font-black tracking-wider text-slate-200 uppercase">🚨 CANLI İHBAR AKIŞI</h3>
            <span className="bg-red-950/80 border border-red-900/60 text-red-400 text-[9px] px-2 py-0.5 rounded-md font-black tracking-widest animate-pulse">
              {incidents.length} AKTİF
            </span>
          </div>

          <div className="flex-1 flex flex-col gap-2 overflow-y-auto pr-0.5">
            {incidents.map((inc) => (
              <div 
                key={inc.id} 
                onClick={() => focusOnLocation(inc.lat, inc.lng, 11)}
                className={`border-l-4 ${inc.color.split(' ')[0]} bg-[#0c1626] border border-blue-900/20 rounded-r-xl p-2.5 flex flex-col gap-2 cursor-pointer hover:border-blue-700/50 transition-all`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[8px] font-black px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">{inc.type}</span>
                  <span className="text-[9px] text-slate-500">{inc.time}</span>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-white tracking-wide">{inc.title}</h4>
                  <p className="text-[9px] text-slate-400 mt-0.5 leading-normal">{inc.desc}</p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleResolve(inc.id); }}
                  className="w-full mt-0.5 border border-blue-900/50 bg-[#122035] hover:bg-emerald-950 hover:text-emerald-400 text-slate-300 font-black py-1 rounded text-[9px] uppercase tracking-wider transition-all"
                >
                  Ekip Ata / Çözüldü
                </button>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* FOOTER BAR */}
      <footer className="grid grid-cols-5 gap-2 text-[9px] font-bold tracking-wider bg-[#09111e] border border-blue-900/40 rounded-xl p-2 text-slate-400 h-[30px] items-center text-center uppercase">
        <div className="border-r border-slate-800/60">📻 Telsiz: <span className="text-emerald-400 font-black">12 Kanal Aktif</span></div>
        <div className="border-r border-slate-800/60">🛸 Drone: <span className="text-blue-400 font-black">4 Drone Aktif</span></div>
        <div className="border-r border-slate-800/60">🛰️ Uydu: <span className="text-emerald-400 font-black">Online</span></div>
        <div className="border-r border-slate-800/60">⚡ Enerji: <span className="text-yellow-400 font-black">Stabil - %87</span></div>
        <div className="text-slate-400 font-mono text-right pr-2">SENKRONİZASYON: OK</div>
      </footer>

    </div>
  );
}