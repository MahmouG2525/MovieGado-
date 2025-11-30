import { Link, useLocation, useNavigate } from "react-router-dom";
import { Heart, Menu, X, Search } from "lucide-react";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";

function Navbar() {
  const favoritesCount = useSelector((state) => state.favorites.items.length);
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/AllMovies", label: "Movies" }, // Shortened label
    { path: "/login", label: "Login" },
    { path: "/Register", label: "Sign Up" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-lg"
          : "bg-gradient-to-b from-black/80 to-transparent border-b border-transparent"
      }`}
    >
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Logo */}
          <Link
            to="/"
            className="hover:scale-105 transition-transform duration-300 flex-shrink-0"
          >
            <img
              src="/logo.png"
              alt="MovieGado"
              className="h-14 md:h-16 w-auto object-contain drop-shadow-lg"
            />
          </Link>

          {/* Center: Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-300 ${
                  isActive(link.path)
                    ? "text-white font-semibold"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Search & Favorites */}
          <div className="flex items-center gap-4">
            {/* Desktop Search - Pill Style */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex items-center relative group"
            >
              <Search
                size={16}
                className="absolute left-3 text-gray-400 group-focus-within:text-white transition-colors"
              />
              <input
                type="text"
                placeholder="Search titles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/10 hover:bg-white/15 focus:bg-black/50 border border-white/10 focus:border-white/30 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-gray-400 outline-none transition-all duration-300 w-48 focus:w-64"
              />
            </form>

            {/* Favorites Icon */}
            <Link
              to="/favorites"
              className="relative p-2 text-gray-300 hover:text-white transition-colors hover:scale-110 duration-200"
              aria-label="Favorites"
            >
              <Heart
                size={24}
                className={favoritesCount > 0 ? "fill-red-500 text-red-500" : ""}
              />
              {favoritesCount > 0 && (
                <span className="absolute top-1 right-0 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-[400px] opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 space-y-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative">
              <Search size={16} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-white/30"
              />
            </form>

            {/* Mobile Links */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-white/10 text-white"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
