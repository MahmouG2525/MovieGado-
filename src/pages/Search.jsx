import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search as SearchIcon, Film, Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorites, removeFromFavorites } from "../slices/favoritesSlice";

const API_KEY = "bdd10d2b8f52bc0a5320d5c9d88bd1ff";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const isFavorite = (movieId) => favorites.some((fav) => fav.id === movieId);

  useEffect(() => {
    if (!query) return;

    const fetchSearchResults = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (error) {
        console.error("Error searching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  if (!query) {
    return (
      <div className="min-h-screen bg-[#0f1014] pt-32 pb-16 px-6 flex items-center justify-center">
        <div className="text-center max-w-lg">
          <div className="bg-white/5 p-6 rounded-full inline-block mb-6">
            <SearchIcon size={48} className="text-gray-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">Search Movies</h1>
          <p className="text-gray-400">Type in the search bar above to find your favorite movies.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1014] pt-24 pb-16">
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Results for "{query}"
          </h1>
          <p className="text-gray-400 text-sm">
            Found {results.length} matches
          </p>
        </div>

        {results.length === 0 && !loading ? (
          <div className="text-center py-20 bg-gray-900/50 rounded-2xl border border-white/5">
            <p className="text-gray-400 text-lg">No movies found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {results.map((movie) => {
              const favorite = isFavorite(movie.id);
              return (
                <div key={movie.id} className="group relative">
                  <Link to={`/movie/${movie.id}`} className="block">
                    <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-gray-800 shadow-lg ring-1 ring-white/5 transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-xl group-hover:ring-white/20">
                      {movie.poster_path ? (
                        <img
                          src={`${IMAGE_BASE}/w500${movie.poster_path}`}
                          alt={movie.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                          <Film size={40} className="text-gray-600" />
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {movie.vote_average > 0 && (
                        <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10">
                          <span className="text-green-400 text-xs font-bold">
                            {movie.vote_average.toFixed(1)}
                          </span>
                        </div>
                      )}

                      <div className="absolute bottom-0 left-0 w-full p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <h3 className="text-white font-bold text-sm line-clamp-1 mb-1">
                          {movie.title}
                        </h3>
                        <p className="text-xs text-gray-400">{movie.release_date?.split("-")[0]}</p>
                      </div>
                    </div>
                  </Link>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      favorite ? dispatch(removeFromFavorites(movie)) : dispatch(addToFavorites(movie));
                    }}
                    className={`absolute top-2 right-2 p-2 rounded-full shadow-lg transition-all duration-300 z-10 ${
                      favorite 
                        ? "bg-red-500 text-white" 
                        : "bg-black/50 text-white hover:bg-white hover:text-red-500 backdrop-blur-sm"
                    }`}
                  >
                    <Heart size={16} className={favorite ? "fill-current" : ""} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
