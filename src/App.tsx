import { useEffect, useState, useCallback } from 'react';
import { Movie } from './types';
import { fetchTrending, fetchMoviesByGenre, searchMovies, GENRES } from './lib/api';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import MovieCard from './components/MovieCard';
import MovieDetailModal from './components/MovieDetailModal';
import MovieSkeleton, { HeroSkeleton } from './components/Skeleton';
import Background from './components/Background';
import { AlertCircle, RefreshCcw, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [genreResults, setGenreResults] = useState<Record<string, Movie[]>>({});
  const [searchResults, setSearchResults] = useState<Movie[] | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const trendingData = await fetchTrending();
      setTrending(trendingData);

      const genrePromises = GENRES.slice(0, 6).map(async (genre) => {
        const movies = await fetchMoviesByGenre(genre.id);
        return { name: genre.name, movies };
      });

      const genresData = await Promise.all(genrePromises);
      const genreMap = genresData.reduce((acc, curr) => {
        acc[curr.name] = curr.movies;
        return acc;
      }, {} as { [key: string]: Movie[] });

      setGenreResults(genreMap);
    } catch (err) {
      setError('Connection failed. Please check your network or API configuration.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }

    try {
      const results = await searchMovies(query);
      setSearchResults(results);
    } catch (err) {
      console.error('Search error:', err);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
        <div className="bg-gray-900/50 p-12 rounded-3xl border border-white/5 text-center max-w-md backdrop-blur-xl">
          <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="text-brand-primary" size={40} />
          </div>
          <h2 className="text-3xl font-display font-black mb-4 uppercase italic">Oops! Something went wrong</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            {error}
          </p>
          <button 
            onClick={loadData}
            className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-all mx-auto shadow-lg active:scale-95"
          >
            <RefreshCcw size={20} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-brand-primary/30">
      <Background />
      <Navbar onSearch={handleSearch} />

      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pb-20"
      >
        {searchResults ? (
          <div className="pt-32 px-4 md:px-8 lg:px-16 max-w-[2000px] mx-auto">
            <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-black uppercase italic tracking-tighter text-white">
                Search <span className="text-brand-primary">Results</span>
              </h2>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">
                "{searchQuery}"
              </p>
            </div>
            
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8 lg:gap-10">
                {searchResults.map((movie, idx) => (
                  <motion.div 
                    key={movie.id}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                  >
                    <MovieCard movie={movie} onClick={setSelectedMovie} onAction={showNotification} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-40 bg-white/5 rounded-[3rem] border border-white/5 backdrop-blur-3xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent pointer-events-none" />
                <p className="text-white text-3xl font-display font-black uppercase italic tracking-tight mb-4">No Matches Found</p>
                <p className="text-gray-500 max-w-md mx-auto">We couldn't find any results for your search. Try different keywords or browse our trending collections.</p>
              </div>
            )}
          </div>
        ) : (
          <>
            {loading ? <HeroSkeleton /> : <Hero movie={trending[0] || null} onInfo={setSelectedMovie} onAction={showNotification} />}

            <div className="relative z-10 -mt-20 md:-mt-32 space-y-4">
              {loading ? (
                <>
                  <MovieSkeleton />
                  <MovieSkeleton />
                  <MovieSkeleton />
                </>
              ) : (
                <>
                  <MovieRow title="Trending Now" movies={trending} onSelectMovie={(m) => setSelectedMovie(m)} onAction={showNotification} />
                  {Object.entries(genreResults).map(([genre, movies]) => (
                    <MovieRow key={genre} title={genre} movies={movies as Movie[]} onSelectMovie={(m) => setSelectedMovie(m)} onAction={showNotification} />
                  ))}
                </>
              )}
            </div>
          </>
        )}
      </motion.main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-8 text-center text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-8 mb-8 text-gray-400">
            <a href="#" className="hover:text-brand-primary transition-colors uppercase tracking-widest text-[10px] font-bold">About</a>
            <a href="#" className="hover:text-brand-primary transition-colors uppercase tracking-widest text-[10px] font-bold">Terms</a>
            <a href="#" className="hover:text-brand-primary transition-colors uppercase tracking-widest text-[10px] font-bold">Privacy</a>
            <a href="#" className="hover:text-brand-primary transition-colors uppercase tracking-widest text-[10px] font-bold">Contact</a>
          </div>
          <p className="font-display font-medium tracking-tighter opacity-50 text-lg mb-2">ETHIO MOVIE</p>
          <p>© {new Date().getFullYear()} Ethio Movie Inc. All rights reserved.</p>
          <p className="mt-4 text-[10px] text-gray-600 max-w-lg mx-auto leading-relaxed">
            This product uses the TMDB API but is not endorsed or certified by TMDB. 
            All movie content and data are provided for demonstration purposes.
          </p>
        </div>
      </footer>

      <MovieDetailModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} onAction={showNotification} />

      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-[200] bg-white text-black px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-bold"
          >
            <CheckCircle2 className="text-green-600" size={20} />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
