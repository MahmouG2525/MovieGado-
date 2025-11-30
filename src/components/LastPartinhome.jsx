import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

function LastPartinhome() {
  return (
    <section className="py-16 bg-[#0f1014]">
      <div className="container max-w-[1300px] mx-auto px-4 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-white/10 p-8 md:p-12 lg:p-16 text-center shadow-2xl">
          {/* Background Glows */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-500/30 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500/30 rounded-full blur-[100px]"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-6">
              <Sparkles size={14} className="text-yellow-400" />
              <span className="text-xs font-semibold text-white tracking-wide uppercase">Premium Access</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Unlock the Full Cinematic Experience
            </h2>
            
            <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
              Join thousands of movie enthusiasts. Get personalized recommendations,
              create watchlists, and never miss a premiere.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/Register"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Get Started Free <ArrowRight size={18} />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-8 py-3.5 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 backdrop-blur-md border border-white/10 transition-all duration-300"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LastPartinhome;
