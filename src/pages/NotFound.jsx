import { Link } from "react-router-dom";
import { Film, Home, AlertCircle } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex items-center justify-center px-4 md:px-8 py-16 pt-28">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
            <div className="relative bg-gradient-to-br from-gray-800/50 to-slate-800/50 backdrop-blur-sm rounded-full p-12 border border-white/10">
              <AlertCircle size={80} className="text-blue-400" />
            </div>
          </div>
        </div>

        {/* 404 Text */}
        <h1 className="text-8xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Page not found
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          The page you are looking for does not exist.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <Link
            to="/AllMovies"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 hover:border-blue-400/40 backdrop-blur-sm transition-all duration-300"
          >
            <Film size={20} />
            Browse Movies
          </Link>
        </div>

        {/* Decorative Element */}

      </div>
    </div>
  );
}

export default NotFound;
