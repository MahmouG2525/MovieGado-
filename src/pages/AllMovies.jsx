import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorites, removeFromFavorites } from "../slices/favoritesSlice";
import { Film, Filter, Heart } from "lucide-react";

function AllMovies() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");

  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/genre/movie/list?api_key=bdd10d2b8f52bc0a5320d5c9d88bd1ff"
    )
      .then((res) => res.json())
      .then((data) => setGenres(data.genres || []))
      .catch((err) => console.error("Error fetching genres:", err));
  }, []);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/movie/popular?api_key=bdd10d2b8f52bc0a5320d5c9d88bd1ff"
    )
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results || []);
        setFilteredMovies(data.results || []);
      })
      .catch((err) => console.error("Error fetching movies:", err));
  }, []);

  const handleGenreChange = (e) => {
    const genre = e.target.value;
    setSelectedGenre(genre);

    if (genre === "All") {
      setFilteredMovies(movies);
    } else {
      setFilteredMovies(
        movies.filter((movie) => movie.genre_ids.includes(Number(genre)))
      );
    }
  };

  const isFavorite = (movieId) => {
    return favorites.some((fav) => fav.id === movieId);
  };

  return (
    <div className="min-h-screen bg-[#0f1014] pt-24 pb-16">
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Explore Movies</h1>
            <p className="text-gray-400 text-sm">Discover new favorites from our collection</p>
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Filter size={18} />
            </div>
            <select
              value={selectedGenre}
              onChange={handleGenreChange}
              className="appearance-none bg-gray-800 text-white pl-10 pr-10 py-3 rounded-xl border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none cursor-pointer min-w-[200px]"
            >
              <option value="All">All Genres</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {filteredMovies.map((movie) => {
            const favorite = isFavorite(movie.id);
            return (
              <div key={movie.id} className="group relative">
                <Link to={`/movie/${movie.id}`} className="block">
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-gray-800 shadow-lg ring-1 ring-white/5 transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-xl group-hover:ring-white/20">
                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Rating Badge */}
                    <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10">
                      <span className="text-green-400 text-xs font-bold">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>

                    {/* Info on Hover */}
                    <div className="absolute bottom-0 left-0 w-full p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <h3 className="text-white font-bold text-sm line-clamp-1 mb-1">
                        {movie.title}
                      </h3>
                      <p className="text-xs text-gray-400">{movie.release_date?.split("-")[0]}</p>
                    </div>
                  </div>
                </Link>

                {/* Favorite Action Button (Absolute) */}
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
      </div>
    </div>
  );
}

export default AllMovies;
