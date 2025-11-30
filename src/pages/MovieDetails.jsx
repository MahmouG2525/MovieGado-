import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorites, removeFromFavorites } from "../slices/favoritesSlice";
import { Heart, Clock, Calendar, Star, ArrowLeft, Film } from "lucide-react";

const API_KEY = "bdd10d2b8f52bc0a5320d5c9d88bd1ff";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);

  const isFavorite = favorites.some((fav) => fav.id === parseInt(id));

  useEffect(() => {
    const fetchMovieData = async () => {
      setLoading(true);
      try {
        // Fetch movie details
        const movieRes = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
        const movieData = await movieRes.json();
        setMovie(movieData);

        // Fetch cast
        const creditsRes = await fetch(`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`);
        const creditsData = await creditsRes.json();
        setCast(creditsData.cast?.slice(0, 10) || []);

        // Fetch similar movies
        const similarRes = await fetch(`${BASE_URL}/movie/${id}/similar?api_key=${API_KEY}`);
        const similarData = await similarRes.json();
        setSimilar(similarData.results?.slice(0, 6) || []);
      } catch (error) {
        console.error("Error fetching movie data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [id]);

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch(removeFromFavorites(movie));
    } else {
      dispatch(addToFavorites(movie));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 pt-28 flex items-center justify-center">
        <div className="text-center">
          <Film size={64} className="text-blue-400 animate-pulse mx-auto mb-4" />
          <p className="text-gray-400 text-xl">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 pt-28 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-xl">Movie not found</p>
          <Link to="/AllMovies" className="text-blue-400 hover:text-blue-300 mt-4 inline-block">
            ← Back to All Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
      {/* Hero Section with Backdrop */}
      <div className="relative h-[70vh] overflow-hidden">
        {/* Backdrop Image */}
        <div className="absolute inset-0">
          <img
            src={`${IMAGE_BASE}/original${movie.backdrop_path}`}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-transparent to-gray-900/50" />
        </div>

        {/* Content */}
        <div className="relative container max-w-[1300px] mx-auto px-4 md:px-8 h-full flex items-end pb-12">
          <div className="flex flex-col md:flex-row gap-8 w-full">
            {/* Poster */}
            <div className="flex-shrink-0">
              <img
                src={`${IMAGE_BASE}/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-64 rounded-xl shadow-2xl border-2 border-white/10"
              />
            </div>

            {/* Movie Info */}
            <div className="flex-1 text-white">
              {/* Back Button */}
              <button
                onClick={() => navigate(-1)}
                className="mb-4 flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <ArrowLeft size={20} />
                Back
              </button>

              {/* Title */}
              <h1 className="text-5xl font-bold mb-2">{movie.title}</h1>
              {movie.tagline && (
                <p className="text-xl text-gray-300 italic mb-4">"{movie.tagline}"</p>
              )}

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center gap-2 bg-yellow-500/20 px-3 py-1.5 rounded-lg">
                  <Star size={18} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">{movie.vote_average?.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar size={18} />
                  <span>{movie.release_date?.split("-")[0]}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Clock size={18} />
                  <span>{movie.runtime} min</span>
                </div>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genres?.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-sm text-blue-300"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              {/* Favorite Button */}
              <button
                onClick={handleFavoriteToggle}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isFavorite
                    ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/50"
                    : "bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20"
                }`}
              >
                <Heart size={20} className={isFavorite ? "fill-white" : ""} />
                {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8 py-12">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold text-white mb-4">Overview</h2>
          <p className="text-gray-300 text-lg leading-relaxed">{movie.overview}</p>
        </div>
      </div>

      {/* Cast Section */}
      {cast.length > 0 && (
        <div className="container max-w-[1300px] mx-auto px-4 md:px-8 py-12">
          <h2 className="text-3xl font-bold text-white mb-6">Cast</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-800">
            {cast.map((actor) => (
              <div
                key={actor.id}
                className="flex-shrink-0 w-40 bg-gradient-to-br from-gray-800/50 to-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-blue-400/30 transition-all duration-300"
              >
                {actor.profile_path ? (
                  <img
                    src={`${IMAGE_BASE}/w185${actor.profile_path}`}
                    alt={actor.name}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-700 flex items-center justify-center">
                    <Film size={48} className="text-gray-500" />
                  </div>
                )}
                <div className="p-3">
                  <p className="text-white font-semibold text-sm truncate">{actor.name}</p>
                  <p className="text-gray-400 text-xs truncate">{actor.character}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similar Movies Section */}
      {similar.length > 0 && (
        <div className="container max-w-[1300px] mx-auto px-4 md:px-8 py-12 pb-24">
          <h2 className="text-3xl font-bold text-white mb-6">Similar Movies</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {similar.map((movie) => (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                className="group bg-gradient-to-br from-gray-800/50 to-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-blue-400/30 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <img
                  src={`${IMAGE_BASE}/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-60 object-cover"
                />
                <div className="p-3">
                  <p className="text-white font-semibold text-sm line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {movie.title}
                  </p>
                  <p className="text-yellow-400 text-xs flex items-center gap-1 mt-1">
                    ⭐ {movie.vote_average?.toFixed(1)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
