import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";


const InteractiveMap = ({ properties, selectedId, onSelect, viewMode }) => {
  const [hoveredId, setHoveredId] = useState(null);
  const isMapView = viewMode === "map";

  // If in mobile list view, don't show the tooltips
  if (isMapView) {
    return (
      <div
        className={`relative w-full h-full min-h-screen bg-slate-100 overflow-hidden group`}
      >
        <div className="absolute inset-0 opacity-40 bg-[url(/images/closeup-shot-vintage-world-map-made-with-puzzles.jpg)] bg-cover bg-center grayscale contrast-[1.2] overflow-hidden" />

        {/* Grid overlay for tech feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-size-[40px_40px]"></div>

        {/* Markers */}
        {properties.map((property) => (
          <Tooltip
            open={
              hoveredId === property.id || selectedId === property.id
            }
            key={property.id}
          >
            <TooltipTrigger asChild>
              <button
                key={property.id}
                className="absolute transform cursor-pointer transition-all duration-300"
                style={{
                  left: `${property.coordinates.x}%`,
                  top: `${property.coordinates.y}%`,
                }}
                onClick={() => onSelect(property.id)}
                onMouseEnter={() => setHoveredId(property.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Marker with hover and selected effects */}
                <div className="relative bg-transparent">
                  {/* Ping effect for selected */}
                  {(selectedId === property.id ||
                    hoveredId === property.id) && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  )}
                  <div
                    className={`relative flex items-center justify-center p-2 rounded-full shadow-lg transition-transform ${
                      selectedId === property.id
                        ? "bg-indigo-600 scale-125"
                        : hoveredId === property.id
                          ? "bg-indigo-500 scale-110"
                          : "bg-transparent hover:bg-gray-50"
                    }`}
                  >
                    <MapPin
                      className={`h-5 w-5 ${
                        selectedId === property.id ||
                        hoveredId === property.id
                          ? "text-white"
                          : "text-gray-700"
                      }`}
                    />
                  </div>
                </div>
              </button>
            </TooltipTrigger>
            <TooltipContent className="bg-white">
              <div className="h-24 rounded-md overflow-hidden mb-2">
                <img
                  src={property.propertyImage}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-bold text-xs text-gray-900 truncate">
                {property.title}
              </h4>
              <p className="text-xs text-indigo-600 font-semibold">
                ${(property.price / 1000000).toFixed(2)}M
              </p>
            </TooltipContent>
          </Tooltip>
        ))}

        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-xs rounded shadow text-gray-900">
          Simulated Map View
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-dvh sm:h-full bg-slate-100 group overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-[url(/images/closeup-shot-vintage-world-map-made-with-puzzles.jpg)] bg-cover bg-center" />
      {/* Grid overlay for tech feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-size-[40px_40px]"></div>

      {/* Markers */}
      {properties.map((property) => (
        <Tooltip
          open={hoveredId === property.id || selectedId === property.id}
          key={property.id}
        >
          <TooltipTrigger asChild>
            <div
              key={property.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 z-10"
              style={{
                left: `${property.coordinates.x}%`,
                top: `${property.coordinates.y}%`,
              }}
              onClick={() => onSelect(property.id)}
              onMouseEnter={() => setHoveredId(property.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Marker with hover and selected effects */}
              <div className="relative">
                {/* Ping effect for selected */}
                {(selectedId === property.id ||
                  hoveredId === property.id) && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                )}
                <div
                  className={`relative flex items-center justify-center p-2 rounded-full shadow-lg transition-transform ${
                    selectedId === property.id
                      ? "bg-indigo-600 scale-125"
                      : hoveredId === property.id
                        ? "bg-indigo-500 scale-110"
                        : "bg-white hover:bg-gray-50"
                  }`}
                >
                  <MapPin
                    className={`h-5 w-5 ${
                      selectedId === property.id || hoveredId === property.id
                        ? "text-white"
                        : "text-gray-700"
                    }`}
                  />
                </div>
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent className="bg-white">
            <div className="h-24 rounded-md overflow-hidden mb-2">
              <img
                src={property.propertyImage}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <h4 className="font-bold text-xs text-gray-900 truncate">
              {property.title}
            </h4>
            <p className="text-xs text-indigo-600 font-semibold">
              ${(property.price / 1000000).toFixed(2)}M
            </p>
          </TooltipContent>
        </Tooltip>
      ))}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-xs rounded shadow text-gray-900">
        Simulated Map View
      </div>
    </div>
  );
}

export default InteractiveMap;
