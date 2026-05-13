import { Play, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../types';
import { getImageUrl } from '../lib/api';

interface HeroProps {
  movie: Movie | null;
  onInfo: (movie: Movie) => void;
  onAction?: (message: string) => void;
}

export default function Hero({ movie, onInfo, onAction }: HeroProps) {
  if (!movie) return (
    <div className="h-[85vh] w-full bg-gray-900 animate-pulse flex items-center justify-center">
      <div className="text-gray-700 text-6xl font-display font-black opacity-20">ETHIO MOVIE</div>
    </div>
  );

  return (
    <div id="hero" className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={getImageUrl(movie.backdrop_path, 'original')} 
          alt={movie.title}
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,transparent_0%,black_100%)] opacity-40" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-[2000px] mx-auto px-4 md:px-12 lg:px-20 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white font-black text-xs shadow-glow">E</span>
            <span className="text-white uppercase tracking-[0.6em] text-[10px] md:text-xs font-black drop-shadow-glow opacity-80">
              Original Premiere
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl md:text-9xl lg:text-[10rem] font-display font-black mb-8 leading-[0.85] text-shadow-hero uppercase italic tracking-tighter text-white"
          >
            {movie.title}
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-4 mb-8 text-sm md:text-base font-bold text-white/60"
          >
            <span className="text-emerald-400">{(movie.vote_average * 10).toFixed(0)}% Match</span>
            <span>{movie.release_date?.split('-')[0]}</span>
            <span className="border border-white/40 px-2 py-0.5 rounded text-[10px]">ULTRA 4K</span>
            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px]">AD+</span>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-gray-300 text-lg md:text-2xl mb-12 line-clamp-3 max-w-2xl text-shadow-lg font-medium leading-relaxed"
          >
            {movie.overview}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-6"
          >
            <motion.button 
              id="watch-btn"
              whileHover={{ scale: 1.05, backgroundColor: "#fff" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAction?.(`Starting playback: ${movie.title}`)}
              className="flex items-center gap-4 bg-white text-black px-10 py-5 rounded-xl font-black text-xl transition-all shadow-[0_20px_50px_rgba(0,0,0,0.5)] active:scale-95"
            >
              <Play size={28} fill="currentColor" />
              PLAY
            </motion.button>
            <motion.button 
              id="info-btn"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onInfo(movie)}
              className="flex items-center gap-4 bg-white/10 backdrop-blur-3xl text-white px-10 py-5 rounded-xl font-black text-xl transition-all border border-white/20 active:scale-95"
            >
              <Info size={28} />
              MORE INFO
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Rating indicator */}
      <div className="absolute bottom-20 right-0 py-2 px-6 bg-white/10 backdrop-blur-xl border-l-4 border-brand-primary text-white font-bold hidden md:block">
        IMDB {movie.vote_average.toFixed(1)}
      </div>
    </div>
  );
}
