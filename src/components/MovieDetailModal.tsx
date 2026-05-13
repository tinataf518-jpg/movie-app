import { useEffect, useState } from 'react';
import { X, Play, Plus, ThumbsUp, Volume2, Globe, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Movie, MovieDetails } from '../types';
import { getImageUrl, fetchMovieDetails } from '../lib/api';

interface MovieDetailModalProps {
  movie: Movie | null;
  onClose: () => void;
  onAction?: (message: string) => void;
}

export default function MovieDetailModal({ movie, onClose, onAction }: MovieDetailModalProps) {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [inList, setInList] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (movie) {
      setLoading(true);
      setInList(false);
      setLiked(false);
      fetchMovieDetails(movie.id).then(data => {
        setDetails(data);
        setLoading(false);
      });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [movie]);

  const handleAction = (type: 'play' | 'list' | 'like') => {
    if (!movie) return;
    if (type === 'play') {
      onAction?.(`Starting playback: ${movie.title}`);
    } else if (type === 'list') {
      const newState = !inList;
      setInList(newState);
      onAction?.(newState ? `Added ${movie.title} to My List` : `Removed ${movie.title} from My List`);
    } else if (type === 'like') {
      const newState = !liked;
      setLiked(newState);
      onAction?.(newState ? `You liked ${movie.title}` : `Removed like from ${movie.title}`);
    }
  };

  if (!movie) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-5xl bg-[#141414] rounded-xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto outline outline-1 outline-white/10"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors border border-white/10"
          >
            <X size={24} />
          </button>

          {/* Banner */}
          <div className="relative aspect-video w-full">
            <img 
              src={getImageUrl(movie.backdrop_path, 'original')} 
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/20 to-transparent" />
            
            <div className="absolute bottom-8 left-8 right-8">
              <h1 className="text-3xl md:text-5xl font-display font-black text-white mb-6 uppercase italic drop-shadow-2xl">
                {movie.title}
              </h1>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => handleAction('play')}
                  className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-md font-bold hover:bg-white/90 transition-all shadow-lg active:scale-95"
                >
                  <Play size={20} fill="currentColor" />
                  Play
                </button>
                <button 
                  onClick={() => handleAction('list')}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all active:scale-90 ${inList ? 'bg-white text-black border-white' : 'text-white border-white/50 hover:bg-white/10'}`}
                >
                  {inList ? <CheckCircle2 size={24} /> : <Plus size={24} />}
                </button>
                <button 
                  onClick={() => handleAction('like')}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all active:scale-90 ${liked ? 'bg-brand-primary text-white border-brand-primary' : 'text-white border-white/50 hover:bg-white/10'}`}
                >
                  <ThumbsUp size={24} fill={liked ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          </div>

          {/* Details Content */}
          <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            <div className="md:col-span-2 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-wrap items-center gap-6 text-sm font-bold font-display"
              >
                <span className="text-green-400 bg-green-400/10 px-2 py-1 rounded">{(movie.vote_average * 10).toFixed(0)}% Recommended</span>
                <span className="flex items-center gap-2 text-gray-400">
                  <Calendar size={16} />
                  {new Date(movie.release_date).getFullYear()}
                </span>
                {details?.runtime && (
                  <span className="flex items-center gap-2 text-gray-400">
                    <Clock size={16} />
                    {Math.floor(details.runtime / 60)}h {details.runtime % 60}m
                  </span>
                )}
                <span className="text-white border-2 border-white/40 px-2 py-0.5 rounded text-[10px] tracking-widest font-black">ULTRA HD 4K</span>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-300 text-xl leading-relaxed font-light first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-brand-primary"
              >
                {movie.overview}
              </motion.p>
              
              {details?.tagline && (
                <motion.p 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-brand-primary font-display font-black italic text-2xl py-4 border-l-4 border-brand-primary pl-6 bg-brand-primary/5 rounded-r-xl shadow-inner"
                >
                  "{details.tagline}"
                </motion.p>
              )}
            </div>

            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h4 className="text-gray-500 uppercase tracking-[0.2em] text-[10px] font-black mb-4">Genre Spectrum</h4>
                <div className="flex flex-wrap gap-2">
                  {details?.genres.map(g => (
                    <span key={g.id} className="bg-white/5 hover:bg-brand-primary/20 hover:text-white transition-all px-4 py-2 rounded-full text-xs text-gray-300 font-bold border border-white/10 hover:border-brand-primary/50 cursor-pointer">
                      {g.name}
                    </span>
                  )) || movie.genre_ids.map(id => (
                    <span key={id} className="bg-white/5 px-4 py-2 rounded-full text-xs text-gray-300">
                      Genre {id}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <h4 className="text-gray-500 uppercase tracking-[0.2em] text-[10px] font-black mb-4">Critical Reception</h4>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-400">User Rating</span>
                    <span className="text-white font-black">{movie.vote_average.toFixed(1)} / 10</span>
                  </div>
                  <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden border border-white/5 p-[1px]">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${movie.vote_average * 10}%` }}
                      transition={{ duration: 1.5, ease: "circOut", delay: 0.6 }}
                      className="bg-gradient-to-r from-brand-secondary to-brand-primary h-full rounded-full shadow-[0_0_15px_rgba(229,9,20,0.5)]"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
