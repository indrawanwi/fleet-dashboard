"use client";

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for Leaflet default icons in Next.js
const customIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const fleets = [
  { id: 'FR-001', pos: [-6.2088, 106.8456] as [number, number], driver: 'Alex Johnson', status: 'Active' },
  { id: 'FR-002', pos: [-6.1751, 106.8650] as [number, number], driver: 'Sarah Williams', status: 'Active' },
  { id: 'FR-003', pos: [-6.2297, 106.8163] as [number, number], driver: 'Michael Chen', status: 'Maintenance' },
  { id: 'FR-004', pos: [-6.2146, 106.8451] as [number, number], driver: 'David Smith', status: 'Active' },
];

function MapController() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);
  return null;
}

export default function MapInner() {
  return (
    <div className="h-full w-full rounded-2xl overflow-hidden border border-zinc-100 shadow-sm relative z-0">
      <MapContainer 
        center={[-6.2088, 106.8456]} 
        zoom={12} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {fleets.map((fleet) => (
          <Marker key={fleet.id} position={fleet.pos} icon={customIcon}>
            <Popup>
              <div className="p-1">
                <p className="font-bold text-zinc-900">{fleet.id}</p>
                <p className="text-xs text-zinc-500">{fleet.driver}</p>
                <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  fleet.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {fleet.status}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
        <MapController />
      </MapContainer>
      
      {/* Overlay info */}
      <div className="absolute top-4 right-4 z-[1000] bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-zinc-200 shadow-lg pointer-events-none">
        <h4 className="text-xs font-bold text-zinc-900 mb-1 leading-none uppercase">Operational Area</h4>
        <p className="text-[10px] text-zinc-500">4 Armada Active in Jabodetabek</p>
      </div>
    </div>
  );
}
