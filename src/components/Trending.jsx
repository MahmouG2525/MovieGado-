import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { TrendingUp, ChevronRight } from "lucide-react";

function Trending() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/trending/movie/day?api_key=bdd10d2b8f52bc0a5320d5c9d88bd1ff"
    )
      .then((res) => res.json())
      .then((data) => setMovies(data.results || []));
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 5,
    slidesToScroll: 2,
    autoplay: false,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <section className="py-8 bg-[#0f1014]">
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white flex items-center gap-3">
            <span className="w-1 h-8 bg-yellow-500 rounded-full"></span>
            Trending Today
          </h2>
          <Link to="/AllMovies" className="text-sm font-medium text-yellow-500 hover:text-white flex items-center gap-1 transition-colors">
            View All <ChevronRight size={16} />
          </Link>
        </div>

        {/* Slider */}
        <div className="-mx-2">
          <Slider {...settings}>
            {movies.map((movie) => (
              <div key={movie.id} className="px-2 pb-4">
                <Link to={`/movie/${movie.id}`} className="block group relative">
                  {/* Card Container */}
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-gray-800 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-black/50 ring-1 ring-white/5 group-hover:ring-white/20">
                    
                    {/* Poster Image */}
                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Badges */}
                    <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10">
                      <span className="text-green-400 text-xs font-bold">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>
                    <div className="absolute top-2 right-2 px-2 py-1 bg-orange-600 rounded-md shadow-lg">
                      <span className="text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <TrendingUp size={10} /> Hot
                      </span>
                    </div>

                    {/* Hover Content */}
                    <div className="absolute bottom-0 left-0 w-full p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <h3 className="text-white font-bold text-sm line-clamp-1 mb-1">
                        {movie.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-gray-300">
                        <span>{movie.release_date?.split("-")[0]}</span>
                        <span className="px-2 py-0.5 border border-white/20 rounded text-[10px]">HD</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}

export default Trending;
