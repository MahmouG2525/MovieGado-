import { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { Star, Calendar, Info, Play } from "lucide-react";
import { Link } from "react-router-dom";

function HeroSlider() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/popular?api_key=bdd10d2b8f52bc0a5320d5c9d88bd1ff"
        );
        setMovies(response.data.results.slice(0, 6)); 
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <section className="relative w-full h-[65vh] md:h-[75vh] lg:h-[80vh]">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true, dynamicBullets: true }}
        loop={true}
        className="w-full h-full"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <div className="relative w-full h-full">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
                {/* Cinematic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1014] via-transparent to-transparent" />
              </div>

              {/* Content Container */}
              <div className="relative h-full container max-w-[1300px] mx-auto px-4 md:px-8 flex items-center">
                <div className="max-w-2xl pt-20">
                  {/* Glass Panel for Text */}
                  <div className="p-6 md:p-8 rounded-2xl bg-black/20 backdrop-blur-sm border border-white/5 shadow-2xl animate-fade-in-up">
                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
                      {movie.title}
                    </h1>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm md:text-base text-gray-200 mb-6 font-medium">
                      <span className="flex items-center gap-1 text-green-400">
                        <Star size={16} fill="currentColor" />
                        {movie.vote_average.toFixed(1)} Rating
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={16} />
                        {movie.release_date?.split("-")[0]}
                      </span>
                    </div>

                    {/* Overview */}
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 line-clamp-3 md:line-clamp-4 max-w-xl drop-shadow-md">
                      {movie.overview}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-4">
                      <Link
                        to={`/movie/${movie.id}`}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105"
                      >
                        {/* <Play size={20} fill="currentColor" />
                        Play Now */}
                        <Info size={20} />
                        More Info
                      </Link>
                      {/* <Link
                        to={`/movie/${movie.id}`}
                        className="flex items-center gap-2 px-6 py-3 bg-gray-600/60 text-white font-bold rounded-full hover:bg-gray-600/80 backdrop-blur-md transition-all duration-300 hover:scale-105"
                      >
                        <Info size={20} />
                        More Info
                      </Link> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default HeroSlider;
