import { useSelector, useDispatch } from "react-redux";
import { removeFromFavorites } from "../slices/favoritesSlice";
import { Link } from "react-router-dom";
import { Heart, Trash2, Film, ArrowRight } from "lucide-react";

function Favorites() {
  const favorites = useSelector((state) => state.favorites.items);
  const dispatch = useDispatch();

  const handleRemove = (movie) => {
    dispatch(removeFromFavorites(movie));
  };

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-[#0f1014] pt-32 pb-16 px-6 flex items-center justify-center">
        <div className="text-center max-w-lg">
          <div className="bg-white/5 p-8 rounded-full inline-block mb-6">
            <Heart size={48} className="text-gray-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">Your List is Empty</h1>
          <p className="text-gray-400 mb-8">
            Movies you add to your favorites will appear here.
          </p>
          <Link
            to="/AllMovies"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all"
          >
            Browse Movies <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1014] pt-24 pb-16">
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8">
        <div className="mb-8 flex items-end gap-3">
          <h1 className="text-3xl font-bold text-white">My List</h1>
          <span className="text-gray-400 text-sm mb-1.5">
            {favorites.length} {favorites.length === 1 ? "title" : "titles"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {favorites.map((movie) => (
            <div key={movie.id} className="group relative">
              <Link to={`/movie/${movie.id}`} className="block">
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-gray-800 shadow-lg ring-1 ring-white/5 transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-xl group-hover:ring-white/20">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10">
                    <span className="text-green-400 text-xs font-bold">
                      {movie.vote_average?.toFixed(1)}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-white font-bold text-sm line-clamp-1 mb-1">
                      {movie.title}
                    </h3>
                    <p className="text-xs text-gray-400">{movie.release_date?.split("-")[0]}</p>
                  </div>
                </div>
              </Link>

              <button
                onClick={() => handleRemove(movie)}
                className="absolute top-2 right-2 p-2 bg-black/50 text-white hover:bg-red-500 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100"
                title="Remove from list"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Favorites;
