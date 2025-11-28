import React, { useState } from 'react';
import { Autocomplete } from '@react-google-maps/api';
import { MapPin, Palette, Type, Wand2 } from 'lucide-react';
import { generateTheme } from '../utils/mapStyles';

const Sidebar = ({ styleConfig, setStyleConfig, setMapCenter }) => {
    const [autocomplete, setAutocomplete] = useState(null);
    const [seedColor, setSeedColor] = useState('#3b82f6');

    const onLoad = (autoC) => setAutocomplete(autoC);

    const onPlaceChanged = () => {
        if (autocomplete !== null) {
            const place = autocomplete.getPlace();
            if (place.geometry && place.geometry.location) {
                setMapCenter({
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng(),
                });
            }
        }
    };

    const handleColorChange = (key, value) => {
        setStyleConfig((prev) => ({ ...prev, [key]: value }));
    };

    const applyTheme = () => {
        const newTheme = generateTheme(seedColor);
        setStyleConfig(newTheme);
    };

    return (
        <div className="w-96 h-full bg-white/90 backdrop-blur-md shadow-2xl p-6 flex flex-col gap-8 overflow-y-auto z-20 border-r border-gray-200">
            <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    MapSnap
                </h1>
                <p className="text-gray-500 text-sm">Design your perfect map.</p>
            </div>

            {/* Location Search */}
            <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <MapPin size={16} /> LOCATION
                </label>
                <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
                    <input
                        type="text"
                        placeholder="Search for a city..."
                        className="w-full p-3 bg-gray-100 rounded-xl border-none focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                </Autocomplete>
            </div>

            {/* Theme Generator */}
            <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Wand2 size={16} /> MAGIC THEME
                </label>
                <div className="flex gap-2">
                    <input
                        type="color"
                        value={seedColor}
                        onChange={(e) => setSeedColor(e.target.value)}
                        className="h-12 w-12 rounded-xl cursor-pointer border-none bg-transparent"
                    />
                    <button
                        onClick={applyTheme}
                        className="flex-1 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
                    >
                        Generate Theme
                    </button>
                </div>
            </div>

            {/* Manual Controls */}
            <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Palette size={16} /> CUSTOMIZE COLORS
                </label>

                <div className="grid grid-cols-1 gap-4">
                    {[
                        { label: 'Water', key: 'water' },
                        { label: 'Landscape', key: 'landscape' },
                        { label: 'Roads', key: 'road' },
                        { label: 'Points of Interest', key: 'poi' },
                        { label: 'Transit', key: 'transit' },
                        { label: 'Administrative', key: 'administrative' },
                        { label: 'Text', key: 'text' },
                    ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <span className="text-gray-600 font-medium">{item.label}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-400 uppercase">{styleConfig[item.key]}</span>
                                <input
                                    type="color"
                                    value={styleConfig[item.key]}
                                    onChange={(e) => handleColorChange(item.key, e.target.value)}
                                    className="h-8 w-8 rounded-full cursor-pointer border-2 border-white shadow-sm"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Toggles */}
            <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Type size={16} /> OPTIONS
                </label>
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
                    <span className="text-gray-600 font-medium">Show Labels</span>
                    <input
                        type="checkbox"
                        checked={styleConfig.labelsEnabled}
                        onChange={(e) => handleColorChange('labelsEnabled', e.target.checked)}
                        className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500"
                    />
                </label>
            </div>
        </div>
    );
};

export default Sidebar;
