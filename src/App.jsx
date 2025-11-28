import React, { useState } from 'react';
import { useJsApiLoader } from '@react-google-maps/api';
import Sidebar from './components/Sidebar';
import MapView from './components/MapView';
import { defaultStyle } from './utils/mapStyles';

const LIBRARIES = ['places'];

function App() {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: LIBRARIES,
  });

  const [styleConfig, setStyleConfig] = useState(defaultStyle);
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 }); // NYC

  if (loadError) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-50 text-red-600">
        Error loading Google Maps: {loadError.message}
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100">
      <Sidebar
        styleConfig={styleConfig}
        setStyleConfig={setStyleConfig}
        setMapCenter={setMapCenter}
      />
      <main className="flex-1 relative">
        <MapView
          styleConfig={styleConfig}
          center={mapCenter}
        />
      </main>
    </div>
  );
}

export default App;
