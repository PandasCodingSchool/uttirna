import React, { useRef, useState } from 'react';
import type { MaritimeChokepoint } from '../../../data/maps/maritime-chokepoints';

interface WorldMapCanvasProps {
  items: MaritimeChokepoint[];
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
}

export const WorldMapCanvas: React.FC<WorldMapCanvasProps> = ({
  items,
  selectedSlug,
  onSelect,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: isFullscreen ? undefined : '2 / 1',
        height: isFullscreen ? '100vh' : undefined,
        background: '#EAF3F6',
        border: '1px solid #DCE5EA',
        borderRadius: isFullscreen ? 0 : 12,
        overflow: 'hidden',
      }}
      role="region"
      aria-label="Interactive World Map of Maritime Chokepoints"
    >
      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Exit full screen' : 'View map in full screen'}
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          zIndex: 30,
          minHeight: 36,
          padding: '6px 12px',
          borderRadius: 8,
          border: '1px solid #DCE5EA',
          background: '#FFFFFF',
          color: '#10222C',
          fontSize: 12,
          fontWeight: 600,
          cursor: 'pointer',
          boxShadow: '0 1px 3px rgba(16, 34, 44, 0.12)',
        }}
      >
        {isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
      </button>
      <svg
        viewBox="0 0 1000 500"
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {/* Subtle graticule */}
        <line x1="0" y1="250" x2="1000" y2="250" stroke="#D1E3E8" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="500" y1="0" x2="500" y2="500" stroke="#D1E3E8" strokeWidth="1" strokeDasharray="4 4" />

        {/* Simplified Continent Silhouettes */}
        <g fill="#D8E5EA" stroke="#B7CDD5" strokeWidth="1">
          {/* North America */}
          <path d="M55,65 L145,50 L240,65 L285,115 L265,165 L285,220 L255,230 L215,190 L165,175 L125,135 L60,100 Z" />
          {/* South America */}
          <path d="M275,235 L335,245 L365,295 L340,380 L300,445 L280,435 L275,345 L260,280 Z" />
          {/* Europe */}
          <path d="M470,70 L565,55 L605,95 L580,138 L525,148 L480,148 L465,115 Z" />
          {/* Africa */}
          <path d="M475,158 L555,155 L618,210 L605,275 L575,355 L540,395 L515,350 L495,275 L462,225 Z" />
          {/* Asia */}
          <path d="M585,65 L750,50 L925,70 L945,115 L865,155 L825,205 L778,242 L740,215 L695,220 L655,185 L595,165 L580,135 Z" />
          {/* Indonesia / Maritime SE Asia */}
          <path d="M760,248 L825,252 L850,268 L775,268 Z" />
          {/* Australia */}
          <path d="M790,305 L885,298 L915,355 L870,395 L795,380 Z" />
        </g>
      </svg>

      {/* Accessible Pin Buttons */}
      {items.map((item) => {
        const isSelected = item.slug === selectedSlug;
        const leftPct = (item.coords.x / 1000) * 100;
        const topPct = (item.coords.y / 500) * 100;
        return (
          <button
            key={item.slug}
            type="button"
            onClick={() => onSelect(item.slug)}
            aria-label={`${item.name} (${item.regionLabel})`}
            aria-pressed={isSelected}
            style={{
              position: 'absolute',
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transform: 'translate(-50%, -50%)',
              width: 44,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              zIndex: isSelected ? 20 : 10,
            }}
          >
            <span
              style={{
                width: isSelected ? 18 : 13,
                height: isSelected ? 18 : 13,
                borderRadius: '50%',
                background: isSelected ? '#10222C' : '#1F7F77',
                border: '2.5px solid #FFFFFF',
                boxShadow: isSelected
                  ? '0 0 0 5px rgba(31, 127, 119, 0.28)'
                  : '0 2px 6px rgba(16, 34, 44, 0.25)',
                transition: 'all 150ms ease',
              }}
            />
          </button>
        );
      })}
    </div>
  );
};
