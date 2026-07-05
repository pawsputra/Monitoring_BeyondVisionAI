"use client";

import { MapPin, Navigation, Clock, ExternalLink } from "lucide-react";
import { formatCoordinate, timeAgo } from "@/utils";
import type { LocationData } from "@/types";

interface Props {
  location: LocationData;
}

export default function LocationCard({ location }: Props) {
  // Build OpenStreetMap embed URL
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${location.longitude - 0.005},${location.latitude - 0.005},${location.longitude + 0.005},${location.latitude + 0.005}&layer=mapnik&marker=${location.latitude},${location.longitude}`;

  const openInMaps = () => {
    window.open(
      `https://www.openstreetmap.org/?mlat=${location.latitude}&mlon=${location.longitude}&zoom=16`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden fade-in">
      {/* Map container */}
      <div className="relative bg-slate-100 dark:bg-slate-800">
        {/*
          Wrapper overflow-hidden + height sedikit lebih besar dari iframe visible area.
          Attribution bar OSM tingginya ~30px — iframe dibuat 30px lebih tinggi
          dari container sehingga attribution bar terpotong di bawah.
        */}
        <div className="relative h-48 overflow-hidden">
          <iframe
            src={mapUrl}
            /*
              Tinggi iframe = container (192px) + tinggi attribution bar (30px) = 222px
              sehingga attribution bar tertutup oleh overflow-hidden container
            */
            style={{ width: "100%", height: "222px", border: 0, marginTop: 0 }}
            title="Device Live Location"
            loading="lazy"
            scrolling="no"
            aria-label="Live GPS location map"
          />
        </div>

        {/* Live GPS badge — pojok kiri atas */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 shadow-md">
          <span className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Live GPS</span>
        </div>

        {/* Open map button — pojok kiri bawah (hindari tombol zoom OSM di kanan atas) */}
        <button
          onClick={openInMaps}
          className="absolute bottom-3 left-3 flex items-center gap-1 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 shadow-md text-xs font-medium text-[#6C4CF1] hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Open Map
        </button>
      </div>

      {/* Attribution OSM — rapi, clickable, sesuai lisensi */}
      <div className="flex items-center justify-end gap-1 px-4 py-1.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-800">
        <span className="text-[10px] text-slate-400 dark:text-slate-500">Map data ©</span>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-[#6C4CF1] hover:underline font-medium"
        >
          OpenStreetMap contributors
        </a>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#6C4CF1]" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Live Location</h3>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="w-3 h-3" />
            {timeAgo(location.lastUpdated)}
          </div>
        </div>

        {location.address && (
          <div className="flex items-center gap-1.5 mb-3 text-sm text-slate-600 dark:text-slate-400">
            <Navigation className="w-3.5 h-3.5 text-[#6C4CF1] flex-shrink-0" />
            <span>{location.address}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
            <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Latitude</p>
            <p className="text-sm font-mono font-semibold text-slate-900 dark:text-white">
              {formatCoordinate(location.latitude)}°
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
            <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Longitude</p>
            <p className="text-sm font-mono font-semibold text-slate-900 dark:text-white">
              {formatCoordinate(location.longitude)}°
            </p>
          </div>
        </div>

        {location.accuracy && (
          <p className="mt-2 text-xs text-slate-400 dark:text-slate-600 text-center">
            GPS accuracy: ±{location.accuracy}m
          </p>
        )}
      </div>
    </div>
  );
}
