import React from 'react';
import { motion } from 'motion/react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  onAction?: (message: string) => void;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies, onSelectMovie, onAction }) => {
  if (movies.length === 0) return null;

  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 md:py-16 pl-4 md:pl-12 lg:pl-16 overflow-hidden group/row"
    >
      <div className="flex items-end justify-between pr-8 mb-8 md:mb-12">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-display font-black text-white uppercase tracking-tighter italic group-hover/row:text-brand-primary transition-all duration-500 flex items-center gap-6">
          <span className="relative">
            {title}
            <span className="absolute -bottom-2 left-0 w-0 h-1 bg-brand-primary group-hover/row:w-full transition-all duration-700 delay-100" />
          </span>
        </h2>
        <motion.button 
          whileHover={{ x: 5 }}
          className="text-xs font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors"
        >
          View All →
        </motion.button>
      </div>
      
      <div 
        className="flex gap-4 md:gap-8 overflow-x-auto pb-12 -mb-12 no-scrollbar snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie, idx) => (
          <motion.div 
            key={movie.id} 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
            className="snap-start first:pl-0"
          >
            <MovieCard movie={movie} onClick={onSelectMovie} onAction={onAction} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default MovieRow;
