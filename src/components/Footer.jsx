import { Link } from "react-router-dom";
import { Film, Github, Linkedin, Mail, Twitter, Instagram, Youtube } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0c] border-t border-white/5 pt-12 pb-8">
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
              <img src="/logo.png" alt="MovieGado" className="h-10 w-auto" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Discover and track your favorite movies.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/AllMovies" className="hover:text-blue-400 transition-colors">Movies</Link></li>
              <li><Link to="/search" className="hover:text-blue-400 transition-colors">Search</Link></li>
              <li><Link to="/favorites" className="hover:text-blue-400 transition-colors">My List</Link></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Developer Column */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="https://github.com/MahmouG2525" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Github size={16} /> GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/mahmoud-gado" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Linkedin size={16} /> LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:mahmoud.gado2002@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail size={16} /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {currentYear} MovieGado. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Data provided by</span>
            <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer" className="hover:opacity-80">
              <img src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg" alt="TMDB" className="h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
