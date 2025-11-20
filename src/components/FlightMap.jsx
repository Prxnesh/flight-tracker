import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Map as MapIcon } from 'lucide-react';

// Fix for default Leaflet marker icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Plane Icon for the map
const planeIcon = new L.DivIcon({
    html: `<div style="transform: rotate(45deg); color: #000; background: white; border-radius: 50%; padding: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; width: 30px; height: 30px;"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M13 2l9 10-9 10"/><path d="M2 12l5-5m0 10l-5-5"/></svg></div>`,
    className: 'custom-plane-icon',
    iconSize: [30, 30],
    iconAnchor: [15, 15]
});

// Component to fit bounds
const FitBounds = ({ bounds }) => {
    const map = useMap();
    useEffect(() => {
        if (bounds && bounds.length > 0) {
            try {
                map.fitBounds(bounds, { padding: [50, 50] });
            } catch (e) {
                console.warn("Could not fit bounds", e);
            }
        }
    }, [bounds, map]);
    return null;
};

const FlightMap = ({ departure, arrival, live }) => {
    // Check if we have valid coordinates
    const hasDepCoords = departure?.latitude && departure?.longitude;
    const hasArrCoords = arrival?.latitude && arrival?.longitude;

    if (!hasDepCoords || !hasArrCoords) {
        return (
            <div className="h-[300px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-inner bg-[#1a1a1a] flex flex-col items-center justify-center text-gray-500 gap-2">
                <MapIcon size={48} className="opacity-20" />
                <span className="text-sm font-medium uppercase tracking-widest opacity-50">Map Data Unavailable</span>
            </div>
        );
    }

    const depLat = parseFloat(departure.latitude);
    const depLng = parseFloat(departure.longitude);
    const arrLat = parseFloat(arrival.latitude);
    const arrLng = parseFloat(arrival.longitude);

    const startPos = [depLat, depLng];
    const endPos = [arrLat, arrLng];

    // Calculate "live" position based on progress if no live data
    const [currentPos, setCurrentPos] = useState(startPos);

    useEffect(() => {
        if (live && live.latitude) {
            setCurrentPos([live.latitude, live.longitude]);
        } else {
            // Simple midpoint for visualization if no live data
            setCurrentPos([
                depLat + (arrLat - depLat) * 0.5,
                depLng + (arrLng - depLng) * 0.5
            ]);
        }
    }, [live, depLat, depLng, arrLat, arrLng]);

    const bounds = [startPos, endPos];

    return (
        <div className="h-[300px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-inner relative z-0 bg-slate-900">
            <MapContainer
                center={currentPos}
                zoom={4}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%' }}
                zoomControl={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker position={startPos}>
                    <Popup>{departure?.airport || 'Departure'}</Popup>
                </Marker>

                <Marker position={endPos}>
                    <Popup>{arrival?.airport || 'Arrival'}</Popup>
                </Marker>

                {/* Route Line */}
                <Polyline
                    positions={[startPos, endPos]}
                    color="#3b82f6"
                    weight={3}
                    opacity={0.8}
                    dashArray="10, 10"
                />

                {/* Plane Icon */}
                <Marker position={currentPos} icon={planeIcon} />

                <FitBounds bounds={bounds} />
            </MapContainer>
        </div>
    );
};

export default FlightMap;
