import { Film, Heart, Search, TrendingUp, Sparkles, Code } from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: <Search size={32} />,
      title: "Smart Search",
      description: "Find any movie instantly with our powerful search engine"
    },
    {
      icon: <Heart size={32} />,
      title: "Favorites",
      description: "Save your favorite movies with persistent local storage"
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Trending",
      description: "Discover what's popular with daily trending updates"
    },
    {
      icon: <Film size={32} />,
      title: "Movie Details",
      description: "Explore cast, ratings, and similar movie recommendations"
    }
  ];

  const techStack = [
    { name: "React 19", color: "from-cyan-400 to-blue-500" },
    { name: "Redux Toolkit", color: "from-purple-400 to-pink-500" },
    { name: "Tailwind CSS", color: "from-blue-400 to-cyan-400" },
    { name: "React Router", color: "from-red-400 to-orange-400" },
    { name: "TMDB API", color: "from-yellow-400 to-orange-500" }
  ];

  const stats = [
    { value: "10K+", label: "Movies" },
    { value: "100%", label: "Free" },
    { value: "24/7", label: "Updated" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 pt-28 pb-16 px-4 md:px-8">
      <div className="container max-w-[1300px] mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-blue-500/20 border border-blue-400/30 rounded-full">
            <Sparkles size={20} className="text-yellow-400" />
            <span className="text-blue-300 text-sm font-medium">About MovieGado</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Your Ultimate Movie Discovery Platform
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            MovieGado is a modern, feature-rich movie discovery platform that helps you explore, search, and save your favorite films. Built with cutting-edge technologies for the best user experience.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-16 max-w-3xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center hover:border-blue-400/30 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Powerful Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-400/30 transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Built With Modern Technologies
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="group relative px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full hover:border-white/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2">
                  <Code size={18} className="text-blue-400" />
                  <span className={`font-semibold bg-gradient-to-r ${tech.color} bg-clip-text text-transparent`}>
                    {tech.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Section */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-gray-800/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                MG
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Mahmoud Gado</h3>
              <p className="text-gray-400 mb-6">Full Stack Developer</p>
              <p className="text-gray-300 mb-6">
                Passionate about creating beautiful, user-friendly web applications with modern technologies. 
                MovieGado demonstrates expertise in React, Redux, and modern UI/UX design principles.
              </p>
              <Link
                to="/AllMovies"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
              >
                <Film size={20} />
                Explore Movies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
