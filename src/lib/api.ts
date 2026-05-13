import { Movie, MovieResponse, Genre, MovieDetails } from '../types';

// TMDB constants
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
// NOTE: Users should provide their own TMDB API key in .env
const API_KEY = (import.meta.env.VITE_TMDB_API_KEY as string) || '';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Mock data for initial development and fallback
const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.",
    poster_path: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlSaba7.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/rAiXTUf09psuH7uY1S0v9Z76Y9S.jpg",
    release_date: "2014-11-05",
    vote_average: 8.4,
    genre_ids: [12, 18, 878]
  },
  {
    id: 2,
    title: "Dune: Part Two",
    overview: "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge.",
    poster_path: "https://image.tmdb.org/t/p/w500/1pdfKFkyb3UxpB7fUBZMDvT9SJu.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/xOMo8NETsO2HnaUEp7vUDJp1pvi.jpg",
    release_date: "2024-02-27",
    vote_average: 8.3,
    genre_ids: [28, 12, 878]
  },
  {
    id: 3,
    title: "The Dark Knight",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent.",
    poster_path: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDp9EXm7NbmZkG9qs97.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/nMKdUUtnkbviS8nuv9vX9Lp0v3e.jpg",
    release_date: "2008-07-16",
    vote_average: 8.5,
    genre_ids: [18, 28, 80, 53]
  },
  {
    id: 101,
    title: "Lamb",
    overview: "A young Ethiopian boy is sent to live with distant relatives and forms an inseparable bond with a sheep.",
    poster_path: "https://image.tmdb.org/t/p/w500/5uYq5tH618R7OAnTfS7npx0P1yG.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/vK3v2x5fU2zUuH7K9z5qX5z9v7p.jpg",
    release_date: "2015-05-22",
    vote_average: 7.2,
    genre_ids: [18]
  },
  {
    id: 102,
    title: "Difret",
    overview: "A brave lawyer journeys outside of Addis Ababa to track down a 14-year-old girl who shot her kidnapper.",
    poster_path: "https://image.tmdb.org/t/p/w500/2Lh6fV68z7h7V0r9y5fN7G8mPjB.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/uK3v2x5fU2zUuH7K9z5qX5z9v7p.jpg",
    release_date: "2014-01-18",
    vote_average: 7.5,
    genre_ids: [18]
  },
  {
    id: 103,
    title: "Teza",
    overview: "An Ethiopian intellectual returns to his country during the Marxist regime to find his home transformed by chaos.",
    poster_path: "https://image.tmdb.org/t/p/w500/A3U5v0O9lE5m7P8wK9z5qX5z9v7p.jpg", 
    backdrop_path: "https://image.tmdb.org/t/p/original/wK3v2x5fU2zUuH7K9z5qX5z9v7p.jpg",
    release_date: "2008-09-02",
    vote_average: 7.8,
    genre_ids: [18]
  },
  {
    id: 4,
    title: "Spider-Man: Across the Spider-Verse",
    overview: "After reuniting with Gwen Stacy, Brooklyn’s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse.",
    poster_path: "https://image.tmdb.org/t/p/w500/8VtB9Cfb9t3jOaBUjSTqUQvPfsZ.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/giH9Sxyo1v7V8RkG543B0Y0S8mN.jpg",
    release_date: "2023-05-31",
    vote_average: 8.4,
    genre_ids: [28, 12, 16, 878]
  },
  {
    id: 5,
    title: "Oppenheimer",
    overview: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    poster_path: "https://image.tmdb.org/t/p/w500/8Gxv2mYrsUicMUP3C7jHstSxpS2.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/rMvYvu4nm9ezB9YmU7qz5S0HFWo.jpg",
    release_date: "2023-07-19",
    vote_average: 8.1,
    genre_ids: [18, 36]
  },
  {
    id: 6,
    title: "The Shawshank Redemption",
    overview: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life.",
    poster_path: "https://image.tmdb.org/t/p/w500/9cq9o987mS6Nfs6v7vXvS9of96x.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/zfbjg0juev79ab9SftoCY9v7p92.jpg",
    release_date: "1994-09-22",
    vote_average: 8.7,
    genre_ids: [18, 80]
  },
  {
    id: 104,
    title: "Adios Addis",
    overview: "A portrait of the vibrant city of Addis Ababa through the eyes of its residents and their dreams.",
    poster_path: "https://image.tmdb.org/t/p/w500/xK3v2x5fU2zUuH7K9z5qX5z9v7p.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/yK3v2x5fU2zUuH7K9z5qX5z9v7p.jpg",
    release_date: "2017-04-12",
    vote_average: 7.0,
    genre_ids: [99]
  },
  {
    id: 7,
    title: "Pulp Fiction",
    overview: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer.",
    poster_path: "https://image.tmdb.org/t/p/w500/d5iIl9h9btztp9kdccPGUuP0sKW.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/suaYUdbvM7vO1dn9G3w0d6HqiYm.jpg",
    release_date: "1994-09-10",
    vote_average: 8.5,
    genre_ids: [53, 80]
  },
  {
    id: 8,
    title: "The Godfather",
    overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family.",
    poster_path: "https://image.tmdb.org/t/p/w500/3bhkrjbsPooize6TAbLFIv5yv3h.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/original/tmU7GeKVZ2uDZZzb0ZMBpORdVsW.jpg",
    release_date: "1972-03-14",
    vote_average: 8.7,
    genre_ids: [18, 80]
  }
];

export const getImageUrl = (path: string | null, size: 'w300' | 'w500' | 'original' = 'w500') => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Poster';
  if (path.startsWith('http')) return path;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const fetchTrending = async (): Promise<Movie[]> => {
  if (!API_KEY) return shuffleMovies(MOCK_MOVIES);
  
  try {
    const response = await fetch(`${TMDB_BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
    if (!response.ok) throw new Error('Failed to fetch trending movies');
    const data: MovieResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching trending:', error);
    return shuffleMovies(MOCK_MOVIES);
  }
};

export const fetchMoviesByGenre = async (genreId: number): Promise<Movie[]> => {
  if (!API_KEY) {
    if (genreId === 1001) {
      return MOCK_MOVIES.filter(m => [101, 102, 103, 104].includes(m.id));
    }
    return shuffleMovies(MOCK_MOVIES).slice(0, 8);
  }

  try {
    const response = await fetch(`${TMDB_BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`);
    if (!response.ok) throw new Error('Failed to fetch movies by genre');
    const data: MovieResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching movies by genre:', error);
    return MOCK_MOVIES;
  }
};

export const searchMovies = async (query: string): Promise<Movie[]> => {
  if (!API_KEY) {
    return MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
  }

  try {
    const response = await fetch(`${TMDB_BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Search failed');
    const data: MovieResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};

export const fetchMovieDetails = async (movieId: number): Promise<MovieDetails | null> => {
  if (!API_KEY) {
    const movie = MOCK_MOVIES.find(m => m.id === movieId);
    if (!movie) return null;
    return {
      ...movie,
      genres: [{ id: 1, name: 'Action' }, { id: 2, name: 'Drama' }],
      runtime: 120,
      tagline: "Experience it in IMAX",
      status: "Released"
    };
  }

  try {
    const response = await fetch(`${TMDB_BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
    if (!response.ok) throw new Error('Failed to fetch movie details');
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

export const GENRES: Genre[] = [
  { id: 1001, name: "Ethiopian Cinema" },
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 99, name: "Documentary" }
];

export const shuffleMovies = (movies: Movie[]) => {
  return [...movies].sort(() => Math.random() - 0.5);
};
