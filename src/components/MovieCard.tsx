import React, { MouseEvent } from 'react';
import { Play, Plus, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../types';
import { getImageUrl } from '../lib/api';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
  onAction?: (message: string) => void;
}

export default function MovieCard({ movie, onClick, onAction }: MovieCardProps) {
  const handleSmallAction = (e: MouseEvent, msg: string) => {
    e.stopPropagation();
    onAction?.(msg);
  };

  return (
    <motion.div
      id={`movie-${movie.id}`}
      layout
      whileHover={{ 
        scale: 1.05, 
        zIndex: 50,
        y: -10,
        transition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] }
      }}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="relative flex-none w-[160px] sm:w-[220px] md:w-[280px] lg:w-[320px] aspect-[2/3] rounded-2xl overflow-hidden cursor-pointer group bg-neutral-900 border border-white/5 shadow-2xl transition-all"
      onClick={() => onClick(movie)}
    >
      <img
        src={getImageUrl(movie.poster_path)}
        alt={movie.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
      />
      
      {/* Dynamic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out flex flex-col justify-end p-5 md:p-8">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
        
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="flex items-center gap-2 mb-3">
             <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-primary text-[10px] font-black text-white shadow-[0_0_15px_rgba(229,9,20,0.5)]">
               TOP
             </span>
             <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase truncate max-w-[150px]">
               {movie.release_date?.split('-')[0] || 'Coming Soon'}
             </span>
          </div>

          <h3 className="text-white font-display font-black text-xl md:text-2xl lg:text-3xl mb-4 uppercase italic leading-none tracking-tighter drop-shadow-[0_4px_12px_rgba(0,0,0,1)]">
            {movie.title}
          </h3>
          
          <div className="flex items-center gap-3 mb-6">
            <motion.button 
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => handleSmallAction(e, `Playing ${movie.title}`)}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black shadow-[0_8px_30px_rgb(0,0,0,0.5)] hover:bg-neutral-100 transition-colors"
            >
              <Play size={20} fill="currentColor" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.15, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => handleSmallAction(e, `Saved to My List`)}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-xl hover:bg-white/20 transition-colors"
            >
              <Plus size={20} />
            </motion.button>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-black">
            <span className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)] tracking-tight">{(movie.vote_average * 10).toFixed(0)}% MATCH</span>
            <span className="text-white/80 border border-white/30 px-2 py-0.5 rounded text-[9px] uppercase tracking-[0.2em] bg-white/5">4K UHD</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
