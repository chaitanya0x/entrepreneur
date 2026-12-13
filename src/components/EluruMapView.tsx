import { useState } from 'react';
import { ArrowDownRight, Compass, MapPin, Minus, Plus, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

interface EluruZone {
  id: string;
  name: string;
  subtitle: string;
  focus: string;
  description: string;
  coords: string;
  x: number;
  y: number;
}

const ELURU_ZONES: EluruZone[] = [
  {
    id: 'rr-pet',
    name: 'R.R. Pet & City Center',
    subtitle: 'Commercial & Retail Core',
    focus: 'Retail · Digital Services · Commerce',
    description:
      'Heart of Eluru’s established business community, connecting local shop owners, service providers, and modern digital storefronts.',
    coords: '16.7107° N, 81.0952° E',
    x: 420,
    y: 255,
  },
  {
    id: 'ashok-nagar',
    name: 'Ashok Nagar & Academic Belt',
    subtitle: 'Campus & Student Innovators',
    focus: 'Education · Technology · Early Ideas',
    description:
      'Vibrant neighborhood connecting college students, aspiring student founders, and first-time builders turning campus projects into ventures.',
    coords: '16.7195° N, 81.1065° E',
    x: 545,
    y: 175,
  },
  {
    id: 'powerpet',
    name: 'Powerpet & Station Precinct',
    subtitle: 'Transit & Trade Gateway',
    focus: 'E-commerce · Logistics · Healthcare',
    description:
      'Key rail and transit corridor linking Eluru entrepreneurs with regional supply chains across Coastal Andhra Pradesh.',
    coords: '16.7062° N, 81.0844° E',
    x: 315,
    y: 290,
  },
  {
    id: 'satrampadu',
    name: 'Satrampadu & NH-16 Corridor',
    subtitle: 'Growth & Industrial Zone',
    focus: 'Manufacturing · Startups · Co-working',
    description:
      'Expanding highway corridor ideal for emerging startups, light manufacturing, distribution hubs, and regional collaborations.',
    coords: '16.7274° N, 81.1240° E',
    x: 685,
    y: 145,
  },
  {
    id: 'tammileru-agro',
    name: 'Tammileru & Agro Belt',
    subtitle: 'Agri-Tech & Food Innovation',
    focus: 'Agriculture · Food & Beverage · Sustainability',
    description:
      'Fertile canal and river basin driving innovation in aquaculture, food processing, farm-to-table brands, and rural supply chains.',
    coords: '16.6940° N, 81.1140° E',
    x: 590,
    y: 350,
  },
];

interface EluruMapViewProps {
  onShareIdeaClick: () => void;
}

export function EluruMapView({ onShareIdeaClick }: EluruMapViewProps) {
  const [activeZoneId, setActiveZoneId] = useState<string>(ELURU_ZONES[0].id);
  const [zoom, setZoom] = useState<number>(1);

  const activeZone =
    ELURU_ZONES.find((zone) => zone.id === activeZoneId) || ELURU_ZONES[0];

  const handleZoomIn = () => setZoom((z) => Math.min(1.36, Number((z + 0.18).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.9, Number((z - 0.18).toFixed(2))));
  const handleReset = () => {
    setZoom(1);
    setActiveZoneId(ELURU_ZONES[0].id);
  };

  return (
    <section
      id="eluru-map"
      className="border-b border-neutral-200 bg-neutral-50 py-20 transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#09090B] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              Regional Footprint · Andhra Pradesh
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Mapping Eluru&apos;s Entrepreneurial Hubs
            </h2>
            <p className="mt-3 max-w-2xl text-base text-neutral-600 dark:text-neutral-300">
              Explore the neighborhoods, campuses, and trade corridors where founders, business
              owners, and innovators across Eluru are building next.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
            16.7107° N, 81.0952° E · Eluru City
          </p>
        </motion.div>

        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#111216] lg:grid-cols-12">
          {/* Left: Aesthetic Interactive Vector Map Canvas */}
          <div className="relative min-h-[360px] overflow-hidden border-b border-neutral-200 bg-[#F3F5F8] dark:border-neutral-800 dark:bg-[#0C0E13] sm:min-h-[440px] lg:col-span-8 lg:border-b-0 lg:border-r">
            {/* Map Controls */}
            <div className="absolute right-4 top-4 z-20 flex flex-col gap-1.5 rounded-xl border border-neutral-200/90 bg-white/90 p-1.5 backdrop-blur-md dark:border-neutral-700/80 dark:bg-neutral-900/90">
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Zoom in map"
                title="Zoom in"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Zoom out map"
                title="Zoom out"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset map view"
                title="Reset view"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Compass Rose Label */}
            <div className="pointer-events-none absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-lg border border-neutral-200/90 bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-700 backdrop-blur-md dark:border-neutral-700/80 dark:bg-neutral-900/90 dark:text-neutral-300">
              <Compass className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>Eluru District, AP</span>
            </div>

            {/* Interactive SVG Cartography */}
            <div
              className="h-full w-full transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            >
              <svg
                viewBox="0 0 900 480"
                role="img"
                aria-label="Interactive architectural map view of Eluru entrepreneurial hubs"
                className="h-full w-full select-none"
              >
                <defs>
                  <pattern
                    id="eluru-grid"
                    width="45"
                    height="45"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 45 0 L 0 0 0 45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      className="text-neutral-300/60 dark:text-neutral-800/70"
                    />
                  </pattern>
                  <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Base Architectural Grid */}
                <rect width="900" height="480" fill="url(#eluru-grid)" />

                {/* Subtle City Boundary Rings */}
                <circle
                  cx="460"
                  cy="250"
                  r="195"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                  className="text-neutral-300 dark:text-neutral-800"
                />
                <circle
                  cx="460"
                  cy="250"
                  r="115"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  className="text-neutral-300/70 dark:text-neutral-800/80"
                />

                {/* Tammileru River & Eluru Canal Waterways */}
                <path
                  d="M -20 340 C 120 315, 220 390, 380 355 C 520 325, 650 395, 920 330"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="16"
                  strokeLinecap="round"
                  className="text-blue-200/80 dark:text-blue-950/80"
                />
                <path
                  d="M -20 340 C 120 315, 220 390, 380 355 C 520 325, 650 395, 920 330"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="text-blue-400/70 dark:text-blue-500/40"
                />

                {/* Eluru Canal Tributary */}
                <path
                  d="M 110 215 C 260 225, 430 205, 620 265 C 740 302, 830 285, 920 295"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  className="text-blue-200/70 dark:text-blue-950/70"
                />

                {/* NH-16 Grand Trunk Highway */}
                <path
                  d="M -20 245 Q 280 215 470 175 T 920 85"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  className="text-amber-500/45 dark:text-amber-500/35"
                />

                {/* Secondary City Arterial Roads */}
                <path
                  d="M 170 90 L 350 280 L 490 420"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-neutral-300 dark:text-neutral-700"
                />
                <path
                  d="M 270 390 L 420 255 L 545 175 L 685 145"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-neutral-300 dark:text-neutral-700"
                />
                <path
                  d="M 210 275 L 590 350 L 760 245"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="text-neutral-300/80 dark:text-neutral-700/80"
                />

                {/* Subtle Geographic Labels */}
                <text
                  x="760"
                  y="108"
                  className="fill-amber-700/80 font-mono text-[10px] font-semibold dark:fill-amber-400/70"
                >
                  NH-16 CORRIDOR
                </text>
                <text
                  x="130"
                  y="366"
                  className="fill-blue-700/70 font-mono text-[10px] font-medium dark:fill-blue-400/60"
                >
                  TAMMILERU &amp; ELURU CANAL
                </text>

                {/* Active Zone Highlight Halo */}
                <circle
                  cx={activeZone.x}
                  cy={activeZone.y}
                  r="48"
                  fill="url(#hub-glow)"
                />

                {/* Interactive Zone Pins */}
                {ELURU_ZONES.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  return (
                    <g
                      key={zone.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${zone.name}`}
                      onClick={() => setActiveZoneId(zone.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveZoneId(zone.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      <circle
                        cx={zone.x}
                        cy={zone.y}
                        r={isActive ? 17 : 12}
                        className={`transition-all duration-200 ${
                          isActive
                            ? 'fill-blue-600/20 stroke-blue-600 dark:fill-blue-500/25 dark:stroke-blue-400'
                            : 'fill-white/80 stroke-neutral-400 hover:stroke-blue-500 dark:fill-neutral-900/90 dark:stroke-neutral-600'
                        }`}
                        strokeWidth={isActive ? 2 : 1.5}
                      />
                      <circle
                        cx={zone.x}
                        cy={zone.y}
                        r={isActive ? 6 : 4.5}
                        className={
                          isActive
                            ? 'fill-blue-600 dark:fill-blue-400'
                            : 'fill-neutral-700 dark:fill-neutral-300'
                        }
                      />
                      <text
                        x={zone.x}
                        y={zone.y - (isActive ? 23 : 18)}
                        textAnchor="middle"
                        className={`font-display text-[11px] font-semibold transition-colors ${
                          isActive
                            ? 'fill-neutral-950 dark:fill-white'
                            : 'fill-neutral-600 dark:fill-neutral-400'
                        }`}
                      >
                        {zone.name.split('&')[0].trim()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Zone Directory & Selected Hub Panel */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeZone.subtitle}</span>
              </div>

              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-neutral-950 dark:text-white">
                {activeZone.name}
              </h3>

              <p className="mt-1.5 font-mono text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                {activeZone.coords}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {activeZone.description}
              </p>

              <p className="mt-3 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Key Sectors: <span className="text-neutral-800 dark:text-neutral-200">{activeZone.focus}</span>
              </p>

              {/* Quick Hub Switcher */}
              <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                <p className="mb-2.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  Explore Eluru Neighborhoods
                </p>
                <div className="flex flex-col gap-1.5">
                  {ELURU_ZONES.map((zone) => {
                    const selected = zone.id === activeZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setActiveZoneId(zone.id)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                          selected
                            ? 'bg-blue-600 text-white'
                            : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900'
                        }`}
                      >
                        <span className="truncate">{zone.name}</span>
                        <span
                          className={`ml-2 shrink-0 text-[11px] ${
                            selected
                              ? 'text-blue-100'
                              : 'text-neutral-400 dark:text-neutral-500'
                          }`}
                        >
                          {zone.subtitle.split('&')[0].trim()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-neutral-800">
              <button
                type="button"
                onClick={onShareIdeaClick}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Put Your Idea on Eluru&apos;s Map</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
