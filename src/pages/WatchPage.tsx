import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_FILMS } from '../data/motozeeData';
import { InstagramBadge, YouTubeBadge } from '../components/ServiceIcons';

interface WatchPageProps {
  videoId?: string;
  onNavigateRoute: (route: string) => void;
}

export const WatchPage: React.FC<WatchPageProps> = ({
  videoId,
  onNavigateRoute,
}) => {
  const activeVideo =
    ALL_FILMS.find((v) => v.id === videoId) || ALL_FILMS[0];

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(12);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    setProgress(8);
    setPlaying(true);
    setActiveChapter(0);
  }, [activeVideo.id]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.55));
    }, 180);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    const idx = Math.min(
      activeVideo.chapters.length - 1,
      Math.floor((progress / 100) * activeVideo.chapters.length)
    );
    setActiveChapter(idx);
  }, [progress, activeVideo.chapters.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#0A0B0D] text-white pt-28 pb-20"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => onNavigateRoute('/')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-[#F5C400] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateRoute('/store-tour')}
            className="text-xs font-semibold text-[#F5C400] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Explore Our Stores</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Full-Width In-Page Theater Stage */}
        <div className="rounded-2xl overflow-hidden bg-[#121417] border border-white/10">
          <div className="relative aspect-video max-h-[600px] w-full bg-black overflow-hidden">
            <motion.img
              key={activeVideo.id}
              src={activeVideo.thumbnail}
              alt={activeVideo.title}
              referrerPolicy="no-referrer"
              animate={playing ? { scale: [1, 1.06, 1.02] } : { scale: 1 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/35" />

            <div className="absolute top-5 left-6 flex items-center gap-2.5 text-xs font-semibold text-white/90">
              {activeVideo.platform === 'youtube' ? (
                <YouTubeBadge className="w-6 h-4" />
              ) : (
                <InstagramBadge className="w-5 h-5" />
              )}
              <span>Motozee Original Film</span>
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause film' : 'Play film'}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/50 hover:bg-[#F5C400] text-white hover:text-[#0A0B0D] backdrop-blur-md border border-white/35 flex items-center justify-center transition-all cursor-pointer"
            >
              {playing ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6 ml-0.5 fill-current" />
              )}
            </button>

            <div className="absolute inset-x-0 bottom-0 p-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-white/85">
                <span>{activeVideo.chapters[activeChapter]?.label}</span>
                <span className="tabular-nums">{activeVideo.duration}</span>
              </div>
              <div
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = ((e.clientX - rect.left) / rect.width) * 100;
                  setProgress(Math.max(0, Math.min(100, pct)));
                }}
                className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden cursor-pointer"
              >
                <div
                  className="h-full bg-[#F5C400] transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    className="text-xs font-semibold text-white hover:text-[#F5C400] cursor-pointer"
                  >
                    {playing ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute' : 'Mute'}
                    className="text-white/80 hover:text-white cursor-pointer"
                  >
                    {muted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeVideo.chapters.map((ch, idx) => (
                    <button
                      key={ch.time}
                      type="button"
                      onClick={() => {
                        setProgress((idx / activeVideo.chapters.length) * 100 + 2);
                        setPlaying(true);
                      }}
                      className={`px-3 py-1 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        activeChapter === idx
                          ? 'bg-[#F5C400] text-[#0A0B0D]'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      {ch.time} · {ch.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {activeVideo.title}
              </h1>
              <p className="text-sm sm:text-[15px] text-white/70 mt-2 max-w-2xl leading-relaxed">
                {activeVideo.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateRoute('/store-tour')}
              className="px-6 py-3 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Tour Our Stores
            </button>
          </div>
        </div>

        {/* Up Next Films Playlist */}
        <div className="mt-14">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5C400]">
            WATCH MOTOZEE IN ACTION
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2">
            All Films &amp; Behind-the-Scenes
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ALL_FILMS.map((film) => {
              const isCurrent = film.id === activeVideo.id;
              return (
                <button
                  key={film.id}
                  type="button"
                  onClick={() => onNavigateRoute(`/watch/${film.id}`)}
                  className={`group relative rounded-2xl overflow-hidden aspect-[16/11] text-left bg-[#121417] cursor-pointer transition-all ${
                    isCurrent
                      ? 'ring-2 ring-[#F5C400]'
                      : 'border border-white/10 hover:-translate-y-1'
                  }`}
                >
                  <img
                    src={film.thumbnail}
                    alt={film.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <div className="absolute top-3 right-3">
                    {film.platform === 'youtube' ? (
                      <YouTubeBadge className="w-6 h-4" />
                    ) : (
                      <InstagramBadge className="w-5 h-5" />
                    )}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                    <span className="text-xs font-semibold text-white line-clamp-2">
                      {film.title}
                    </span>
                    <span className="text-[11px] font-semibold text-white/80 tabular-nums shrink-0">
                      {film.duration}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
