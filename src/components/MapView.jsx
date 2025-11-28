import React, { useRef, useCallback } from 'react';
import { GoogleMap } from '@react-google-maps/api';
import html2canvas from 'html2canvas';
import { Download } from 'lucide-react';
import { generateMapStyle } from '../utils/mapStyles';

const containerStyle = {
    width: '100%',
    height: '100%',
};

const defaultCenter = {
    lat: 40.7128,
    lng: -74.0060, // New York
};

const MapView = ({ styleConfig, center, onMapLoad }) => {
    const mapRef = useRef(null);

    const onLoad = useCallback((map) => {
        mapRef.current = map;
        if (onMapLoad) onMapLoad(map);
    }, [onMapLoad]);

    const onUnmount = useCallback(() => {
        mapRef.current = null;
    }, []);

    const handleDownload = async () => {
        const mapElement = document.querySelector('.gm-style').parentElement; // Target the map container
        if (!mapElement) return;

        try {
            const canvas = await html2canvas(mapElement, {
                useCORS: true,
                allowTaint: true,
                ignoreElements: (element) => {
                    // Optional: ignore specific UI controls if they are overlaying the map and we don't want them
                    return element.classList.contains('map-control-ignore');
                }
            });

            const link = document.createElement('a');
            link.download = 'my-custom-map.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            console.error("Error generating image:", err);
            alert("Failed to download map. Note: Google Maps sometimes restricts screenshots due to CORS.");
        }
    };

    const mapOptions = {
        styles: generateMapStyle(styleConfig),
        disableDefaultUI: true, // Clean look
        zoomControl: true,
    };

    return (
        <div className="relative w-full h-full">
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={center || defaultCenter}
                zoom={12}
                onLoad={onLoad}
                onUnmount={onUnmount}
                options={mapOptions}
            />

            <button
                onClick={handleDownload}
                className="absolute bottom-8 right-8 bg-white text-black p-4 rounded-full shadow-xl hover:scale-105 transition-transform z-10 flex items-center gap-2 font-bold"
                title="Download Map"
            >
                <Download size={24} />
                <span>Download</span>
            </button>
        </div>
    );
};

export default MapView;
