import React, { useState } from 'react';
import { Waypoint } from '../data/mountains';
import { Droplet, Tent, Mountain as MountainIcon, AlertTriangle } from 'lucide-react';

interface ElevationProfileProps {
  waypoints: Waypoint[];
  trailName: string;
  mountainName: string;
}

export const ElevationProfile: React.FC<ElevationProfileProps> = ({
  waypoints,
  trailName,
  mountainName
}) => {
  const [selectedWaypoint, setSelectedWaypoint] = useState<Waypoint | null>(
    waypoints[waypoints.length - 1] || null
  );

  if (!waypoints || waypoints.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
        Data profil elevasi jalur belum tersedia.
      </div>
    );
  }

  const minElev = Math.min(...waypoints.map(w => w.elevation));
  const maxElev = Math.max(...waypoints.map(w => w.elevation));
  const maxDist = Math.max(...waypoints.map(w => w.distanceKm));

  const elevRange = maxElev - minElev || 1;
  const distRange = maxDist || 1;

  // SVG viewBox coordinates
  const svgWidth = 800;
  const svgHeight = 240;
  const paddingX = 45;
  const paddingY = 30;
  const plotWidth = svgWidth - paddingX * 2;
  const plotHeight = svgHeight - paddingY * 2;

  // Calculate points
  const points = waypoints.map(w => {
    const x = paddingX + (w.distanceKm / distRange) * plotWidth;
    const y = svgHeight - paddingY - ((w.elevation - minElev) / elevRange) * plotHeight;
    return { ...w, x, y };
  });

  const pathD = points.reduce((acc, curr, idx) => {
    return idx === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`;
  }, '');

  // Fill area under the line
  const areaD = `${pathD} L ${points[points.length - 1].x} ${svgHeight - paddingY} L ${points[0].x} ${svgHeight - paddingY} Z`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
        <div>
          <div className="text-xs font-bold text-emerald-700 uppercase tracking-wide">
            Profil Topografi & Titik Kritis Jalur
          </div>
          <h3 className="text-base font-bold text-slate-900">
            {mountainName} · {trailName}
          </h3>
        </div>
        <div className="text-xs text-slate-500">
          Total Jarak: <span className="text-slate-900 font-bold tabular-nums">{maxDist} km</span> · Elevasi: <span className="text-emerald-700 font-bold tabular-nums">+{maxElev - minElev} m</span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[600px]">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-48 select-none"
          >
            <defs>
              <linearGradient id="elevGradientLight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.03" />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            <line
              x1={paddingX}
              y1={paddingY}
              x2={svgWidth - paddingX}
              y2={paddingY}
              stroke="#e2e8f0"
              strokeDasharray="4 4"
            />
            <line
              x1={paddingX}
              y1={paddingY + plotHeight / 2}
              x2={svgWidth - paddingX}
              y2={paddingY + plotHeight / 2}
              stroke="#e2e8f0"
              strokeDasharray="4 4"
            />
            <line
              x1={paddingX}
              y1={svgHeight - paddingY}
              x2={svgWidth - paddingX}
              y2={svgHeight - paddingY}
              stroke="#cbd5e1"
            />

            {/* Altitude label indicators */}
            <text x={paddingX - 8} y={paddingY + 4} fill="#64748b" fontSize="11" fontWeight="600" textAnchor="end" className="tabular-nums">
              {maxElev}m
            </text>
            <text x={paddingX - 8} y={paddingY + plotHeight / 2 + 4} fill="#64748b" fontSize="11" fontWeight="600" textAnchor="end" className="tabular-nums">
              {Math.round((maxElev + minElev) / 2)}m
            </text>
            <text x={paddingX - 8} y={svgHeight - paddingY + 4} fill="#64748b" fontSize="11" fontWeight="600" textAnchor="end" className="tabular-nums">
              {minElev}m
            </text>

            {/* Area under line */}
            <path d={areaD} fill="url(#elevGradientLight)" />

            {/* Path Stroke */}
            <path d={pathD} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Waypoint nodes */}
            {points.map((pt, idx) => {
              const isSelected = selectedWaypoint?.name === pt.name;
              return (
                <g
                  key={idx}
                  className="cursor-pointer group"
                  onClick={() => setSelectedWaypoint(pt)}
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6 : 4.5}
                    fill={isSelected ? '#059669' : '#ffffff'}
                    stroke={pt.hasWater ? '#0284c7' : pt.isCampsite ? '#ea580c' : '#059669'}
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all duration-150"
                  />
                  {/* Waypoint name label */}
                  <text
                    x={pt.x}
                    y={pt.y - 10}
                    fill={isSelected ? '#0f172a' : '#475569'}
                    fontSize="10"
                    fontWeight={isSelected ? '700' : '500'}
                    textAnchor="middle"
                  >
                    {pt.name.split(' (')[0].replace('Pos ', 'P')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Waypoint Card Details */}
      {selectedWaypoint && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs sm:text-sm text-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/60 pb-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <MountainIcon className="h-4 w-4 text-emerald-600" />
              <span>{selectedWaypoint.name}</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-emerald-800 font-extrabold tabular-nums">
                {selectedWaypoint.elevation} mdpl
              </span>
              <span className="text-emerald-400">·</span>
              <span className="text-slate-700 font-medium tabular-nums">
                {selectedWaypoint.distanceKm} km dari basecamp
              </span>
              <span className="text-emerald-400">·</span>
              <span className="text-slate-700 font-medium tabular-nums">
                ±{selectedWaypoint.estHours} jam jalan
              </span>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-slate-500 font-medium">Kondisi Medan:</span>
              <p className="text-slate-800 font-semibold mt-0.5">{selectedWaypoint.terrain}</p>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Sumber Air:</span>
              <div className="mt-0.5 flex items-center gap-1">
                {selectedWaypoint.hasWater ? (
                  <>
                    <Droplet className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                    <span className="text-sky-800 font-semibold">{selectedWaypoint.waterNote || 'Tersedia sumber air'}</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                    <span className="text-amber-800 font-semibold">Tidak ada sumber air (Bawa stok)</span>
                  </>
                )}
              </div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Area Pasang Tenda:</span>
              <div className="mt-0.5 flex items-center gap-1">
                {selectedWaypoint.isCampsite ? (
                  <>
                    <Tent className="h-3.5 w-3.5 text-orange-600 shrink-0" />
                    <span className="text-orange-800 font-semibold">Rekomendasi Area Camp</span>
                  </>
                ) : (
                  <span className="text-slate-500">Hanya untuk istirahat singkat</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
