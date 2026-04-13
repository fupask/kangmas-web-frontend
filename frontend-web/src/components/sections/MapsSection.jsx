import React, { useState, useEffect } from 'react';
import { GoogleMap, useLoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { StarIcon, MapPinIcon } from '@heroicons/react/24/solid';
import { fetchVerifiedTukangs } from '../../services/api';

const mapContainerStyle = {
  width: '100%',
  height: '500px',
  borderRadius: '1rem',
};

// Default center: Telkom University Bandung
const center = {
  lat: -6.974001,
  lng: 107.630348,
};

// Fallback dummy data if API is empty or fails
const fallbackDummyData = [
  { id: 'd1', name: 'Budi (Ahli Listrik)', rating: 4.8, status: 'Available', lat: -6.973001, lng: 107.630548 },
  { id: 'd2', name: 'Andi (Service AC)', rating: 4.5, status: 'Busy', lat: -6.974501, lng: 107.628348 },
  { id: 'd3', name: 'Joko (Tukang Bangunan)', rating: 4.9, status: 'Available', lat: -6.975001, lng: 107.631348 },
  { id: 'd4', name: 'Siti (Pengecatan)', rating: 4.6, status: 'Busy', lat: -6.972001, lng: 107.632348 },
  { id: 'd5', name: 'Dimas (Perbaikan Air)', rating: 4.7, status: 'Available', lat: -6.974801, lng: 107.629348 },
];

export default function MapsSection() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '', 
  });

  const [tukangList, setTukangList] = useState([]);
  const [selectedTukang, setSelectedTukang] = useState(null);

  useEffect(() => {
    loadMapData();
  }, []);

  const loadMapData = async () => {
    try {
      const res = await fetchVerifiedTukangs();
      const apiData = res.data?.data || res.data || [];
      if (apiData.length === 0) {
         setTukangList(fallbackDummyData);
      } else {
         setTukangList(apiData);
      }
    } catch (error) {
      console.warn("Gagal memanggil API Maps, menggunakan data dummy fallback", error);
      setTukangList(fallbackDummyData);
    }
  };

  const getStatusColor = (status) => {
     return status === 'Available' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100';
  }

  return (
    <section id="maps" className="w-full bg-white py-20 border-t border-gray-100">
      <div className="kangmas-container">
        <div className="text-center mb-12">
          <div className="inline-block text-primary text-sm font-semibold mb-2">Pusat Layanan</div>
          <h2 className="text-3xl font-bold text-gray-900">Area Layanan Terfokus</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Area utama operasional KANGMAS saat ini dipusatkan di sekitar kawasan Telkom University Bandung.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-2 shadow-inner relative">
          {loadError ? (
            <div className="h-[500px] flex items-center justify-center text-red-500 font-bold bg-white rounded-xl">
              Error Loading Maps
            </div>
          ) : !isLoaded ? (
            <div className="h-[500px] flex items-center justify-center text-gray-500 font-bold bg-white rounded-xl">
              Loading Google Maps...
            </div>
          ) : (
            <>
              {/* Optional UI overlay for visual context without valid API Key */}
              <div className="absolute top-6 right-6 z-10 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-md border border-gray-200 pointer-events-none">
                 <p className="text-xs font-bold text-gray-800">Menampilkan hasil di:</p>
                 <p className="text-sm font-semibold text-primary">Telkom University, Bandung</p>
              </div>

              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                zoom={15}
                center={center}
                options={{
                   disableDefaultUI: true,
                   zoomControl: true,
                }}
              >
                {/* Main Marker for Telkom University */}
                <Marker
                   position={center}
                   icon={{
                      url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png" 
                   }}
                />

                {tukangList.map((tukang) => {
                  // Fallback ke posisi tengah kalau lat lang tak tersedia
                  const posLat = tukang.lat ? parseFloat(tukang.lat) : center.lat + (Math.random() - 0.5) * 0.01;
                  const posLng = tukang.lng ? parseFloat(tukang.lng) : center.lng + (Math.random() - 0.5) * 0.01;
                  
                  return (
                    <Marker
                      key={tukang.id}
                      position={{ lat: posLat, lng: posLng }}
                      onClick={() => setSelectedTukang({...tukang, lat: posLat, lng: posLng, rating: tukang.rating || 4.5, status: tukang.status || 'Available'})}
                    />
                  );
                })}

                {selectedTukang && (
                  <InfoWindow
                    position={{ lat: selectedTukang.lat, lng: selectedTukang.lng }}
                    onCloseClick={() => setSelectedTukang(null)}
                  >
                    <div className="p-2 min-w-[220px]">
                      <h3 className="font-bold text-gray-900 text-lg">{selectedTukang.nama || selectedTukang.name}</h3>
                      <div className="flex items-center gap-1 mt-1 font-semibold text-gray-700">
                        <StarIcon className="w-4 h-4 text-yellow-400" />
                        {selectedTukang.rating}
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                         <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Status:</span>
                         <span className={`px-2 py-0.5 rounded text-xs font-bold ${getStatusColor(selectedTukang.status)}`}>
                            {selectedTukang.status}
                         </span>
                      </div>

                      <button 
                        disabled={selectedTukang.status === 'Busy'}
                        className={`mt-4 w-full font-bold py-1.5 rounded text-sm transition ${
                           selectedTukang.status === 'Available' ? 'bg-primary text-gray-900 hover:bg-primary-hover' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {selectedTukang.status === 'Available' ? 'Pesan Sekarang' : 'Tukang Sibuk'}
                      </button>
                    </div>
                  </InfoWindow>
                )}
              </GoogleMap>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
