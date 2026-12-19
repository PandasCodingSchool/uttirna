import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { zoom as d3Zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import { select } from 'd3-selection';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';
import {
  MARITIME_CHOKEPOINTS,
  REGION_LABELS,
  type WorldRegion,
} from '../../../data/maps/maritime-chokepoints';
import { FactCard } from './FactCard';
import { ChokepointListView } from './ChokepointListView';
import './chokepoints.css';

const WIDTH = 960;
const HEIGHT = 480;
const INDIA_ISO = '356';

const topology = countriesAtlas as unknown as Topology<{
  countries: GeometryCollection<{ name?: string }>;
}>;

const countriesGeo = feature(topology, topology.objects.countries);

export const ChokepointsExplorer: React.FC = () => {
  const shellRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomBehaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  const [transform, setTransform] = useState(zoomIdentity);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState<WorldRegion | 'all'>('all');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(MARITIME_CHOKEPOINTS[0].slug);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const projection = useMemo(
    () => geoNaturalEarth1().fitExtent([[10, 10], [WIDTH - 10, HEIGHT - 10]], countriesGeo),
    []
  );
  const pathGenerator = useMemo(() => geoPath(projection), [projection]);
  const graticulePath = useMemo(() => pathGenerator(geoGraticule10()) || '', [pathGenerator]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MARITIME_CHOKEPOINTS.filter((item) => {
      if (region !== 'all' && item.region !== region) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.connects.some((c) => c.toLowerCase().includes(q)) ||
        item.borderingCountries.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [search, region]);

  const selectedItem = useMemo(
    () => filtered.find((i) => i.slug === selectedSlug) || filtered[0] || null,
    [filtered, selectedSlug]
  );

  const borderingSet = useMemo(
    () => new Set(selectedItem?.borderingIsoCodes || []),
    [selectedItem]
  );

  // Setup d3-zoom on the SVG
  useEffect(() => {
    if (!svgRef.current || viewMode !== 'map') return;
    const svg = select(svgRef.current);
    const zb = d3Zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .translateExtent([[0, 0], [WIDTH, HEIGHT]])
      .on('zoom', (event) => {
        setTransform(event.transform);
      });
    zoomBehaviorRef.current = zb;
    svg.call(zb);
    return () => {
      svg.on('.zoom', null);
    };
  }, [viewMode]);

  const zoomToPoint = (lat: number, lon: number, scale = 3.2) => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    const pt = projection([lon, lat]);
    if (!pt) return;
    const [x, y] = pt;
    const tx = WIDTH / 2 - x * scale;
    const ty = HEIGHT / 2 - y * scale;
    const next = zoomIdentity.translate(tx, ty).scale(scale);
    select(svgRef.current).call(zoomBehaviorRef.current.transform, next);
  };

  const handleSelect = (slug: string) => {
    setSelectedSlug(slug);
    setMobileSheetOpen(true);
    const found = MARITIME_CHOKEPOINTS.find((i) => i.slug === slug);
    if (found && viewMode === 'map') {
      zoomToPoint(found.latLon[0], found.latLon[1], 3.2);
    }
  };

  const handleZoomBy = (factor: number) => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    select(svgRef.current).call(zoomBehaviorRef.current.scaleBy, factor);
  };

  const handleReset = () => {
    setSearch('');
    setRegion('all');
    setViewMode('map');
    if (svgRef.current && zoomBehaviorRef.current) {
      select(svgRef.current).call(zoomBehaviorRef.current.transform, zoomIdentity);
    }
  };

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!shellRef.current) return;
    if (!document.fullscreenElement) {
      await shellRef.current.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  return (
    <div ref={shellRef} className="mc-atlas-shell">
      {/* Left White Sidebar */}
      <aside className="mc-sidebar" aria-label="Maritime chokepoints navigation">
        <div>
          <h2 className="mc-sidebar-title">World Maritime Atlas</h2>
          <p className="mc-sidebar-sub">Natural Earth 110m &middot; Static geodata</p>
        </div>

        <div className="mc-pill-grid">
          <button
            type="button"
            className={`mc-cat-btn ${region === 'all' ? 'active' : ''}`}
            onClick={() => setRegion('all')}
          >
            All ({MARITIME_CHOKEPOINTS.length})
          </button>
          {(Object.keys(REGION_LABELS) as WorldRegion[]).map((rKey) => (
            <button
              key={rKey}
              type="button"
              className={`mc-cat-btn ${region === rKey ? 'active' : ''}`}
              onClick={() => setRegion(rKey)}
            >
              {REGION_LABELS[rKey].split('&')[0].trim()}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="mc-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search strait, sea, or country..."
          aria-label="Search maritime chokepoints"
        />

        <div className="mc-list" role="list">
          {filtered.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => handleSelect(item.slug)}
              className={`mc-list-btn ${selectedItem?.slug === item.slug ? 'active' : ''}`}
            >
              <span>{item.name.replace(' (Turkish Straits)', '')}</span>
              <span style={{ fontSize: 10, color: '#5b6e7b', textTransform: 'uppercase' }}>
                {item.type}
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <p style={{ fontSize: 12, color: '#5b6e7b', margin: '8px 4px' }}>No matches found.</p>
          )}
        </div>
      </aside>

      {/* Center Map Stage (Full Width, FactCard Never Covers It) */}
      <div className="mc-map-stage">
        <div className="mc-floating-toolbar">
          <button
            type="button"
            className={`mc-tool-btn ${viewMode === 'map' ? 'active' : ''}`}
            onClick={() => setViewMode('map')}
          >
            Map View
          </button>
          <button
            type="button"
            className={`mc-tool-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List View
          </button>
          <button type="button" className="mc-tool-btn" onClick={handleReset}>
            Reset
          </button>
          <button type="button" className="mc-tool-btn" onClick={toggleFullscreen}>
            {isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
          </button>
        </div>

        {viewMode === 'map' ? (
          <>
            <svg
              ref={svgRef}
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              className="mc-map-svg"
              role="region"
              aria-label="Interactive Natural Earth world map of maritime chokepoints"
            >
              <g transform={`translate(${transform.x},${transform.y}) scale(${transform.k})`}>
                {/* Faint graticule */}
                <path d={graticulePath} fill="none" stroke="#C5DCE3" strokeWidth={0.5 / transform.k} />

                {/* Countries */}
                <g>
                  {countriesGeo.features.map((f, idx) => {
                    const id = String(f.id ?? '').padStart(3, '0');
                    const isBordering = borderingSet.has(id);
                    const isIndia = id === INDIA_ISO;
                    const fill = isBordering
                      ? '#1F7F77'
                      : isIndia
                      ? '#99C7B7'
                      : selectedItem
                      ? '#DCE6E2'
                      : '#C9DBD4';
                    return (
                      <path
                        key={id || idx}
                        d={pathGenerator(f) || ''}
                        fill={fill}
                        stroke="#FFFFFF"
                        strokeWidth={0.5 / transform.k}
                        style={{ transition: 'fill 200ms ease' }}
                      />
                    );
                  })}
                </g>

                {/* Pins (Circle for Strait, Diamond for Canal) */}
                {filtered.map((item) => {
                  const pt = projection([item.latLon[1], item.latLon[0]]);
                  if (!pt) return null;
                  const [x, y] = pt;
                  const isSelected = item.slug === selectedItem?.slug;
                  const isCanal = item.type === 'canal';
                  const inv = 1 / Math.sqrt(transform.k);
                  const r = (isSelected ? 7.5 : 5.5) * inv;
                  return (
                    <g
                      key={item.slug}
                      className={`mc-pin-group ${isSelected ? 'is-selected' : ''}`}
                      tabIndex={0}
                      role="button"
                      aria-label={`${item.name} (${item.type}, ${item.regionLabel})`}
                      aria-pressed={isSelected}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(item.slug);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelect(item.slug);
                        }
                      }}
                    >
                      {/* Invisible 44px-equivalent tap target */}
                      <circle cx={x} cy={y} r={16 * inv} fill="transparent" />

                      {/* Pulsing ring on selected pin */}
                      {isSelected && (
                        <circle
                          cx={x}
                          cy={y}
                          r={r}
                          fill="none"
                          stroke="#1F7F77"
                          strokeWidth={2 * inv}
                          className="mc-pin-pulse"
                        />
                      )}

                      {isCanal ? (
                        <rect
                          x={x - r * 0.85}
                          y={y - r * 0.85}
                          width={r * 1.7}
                          height={r * 1.7}
                          transform={`rotate(45 ${x} ${y})`}
                          fill={isSelected ? '#10222C' : '#F2B84B'}
                          stroke="#FFFFFF"
                          strokeWidth={1.6 * inv}
                        />
                      ) : (
                        <circle
                          cx={x}
                          cy={y}
                          r={r}
                          fill={isSelected ? '#10222C' : '#1F7F77'}
                          stroke="#FFFFFF"
                          strokeWidth={1.6 * inv}
                        />
                      )}

                      {/* Label on hover/focus/selected */}
                      <g className="mc-pin-label">
                        <text
                          x={x}
                          y={y - r - 5 * inv}
                          textAnchor="middle"
                          fontSize={10 * inv}
                          fontWeight={700}
                          fill="#10222C"
                          stroke="#FFFFFF"
                          strokeWidth={3 * inv}
                          paintOrder="stroke"
                        >
                          {item.name.replace(' (Turkish Straits)', '')}
                        </text>
                        {isSelected && (
                          <text
                            x={x}
                            y={y + r + 11 * inv}
                            textAnchor="middle"
                            fontSize={8 * inv}
                            fontWeight={600}
                            fill="#1F7F77"
                            stroke="#FFFFFF"
                            strokeWidth={2.5 * inv}
                            paintOrder="stroke"
                          >
                            {item.connects[0]} ↔ {item.connects[1]}
                          </text>
                        )}
                      </g>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Zoom +/- Controls */}
            <div className="mc-zoom-controls">
              <button
                type="button"
                className="mc-zoom-btn"
                onClick={() => handleZoomBy(1.5)}
                aria-label="Zoom in"
              >
                +
              </button>
              <button
                type="button"
                className="mc-zoom-btn"
                onClick={() => handleZoomBy(0.67)}
                aria-label="Zoom out"
              >
                −
              </button>
            </div>

            {/* Compact Legend */}
            <div className="mc-legend" aria-hidden="true">
              <span className="mc-legend-item">
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#1F7F77' }} />
                Strait
              </span>
              <span className="mc-legend-item">
                <span style={{ width: 8, height: 8, transform: 'rotate(45deg)', background: '#F2B84B' }} />
                Canal
              </span>
              <span className="mc-legend-item">
                <span style={{ width: 10, height: 10, borderRadius: 2, background: '#99C7B7' }} />
                India
              </span>
              <span className="mc-legend-item">
                <span style={{ width: 10, height: 10, borderRadius: 2, background: '#1F7F77' }} />
                Bordering
              </span>
            </div>
          </>
        ) : (
          <div style={{ padding: '56px 16px 16px', overflowY: 'auto' }}>
            <ChokepointListView
              items={filtered}
              selectedSlug={selectedItem?.slug ?? null}
              onSelect={handleSelect}
            />
          </div>
        )}
      </div>

      {/* Dedicated Right-Side FactCard Panel (Does NOT cover the map) */}
      <div className="mc-side-card">
        <FactCard item={selectedItem} />
      </div>

      {/* Mobile Bottom Sheet */}
      {mobileSheetOpen && selectedItem && (
        <div className="mc-mobile-sheet" role="dialog" aria-label={selectedItem.name}>
          <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
            <FactCard item={selectedItem} onClose={() => setMobileSheetOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ChokepointsExplorer;
