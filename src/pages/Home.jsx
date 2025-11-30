import NowPlaying from "../components/NowPlaying";
import HeroSlider from "../components/HeroSlider";
import LastPartinhome from "../components/LastPartinhome";
import Trending from "../components/Trending";

function Home() {
  return (
    <div className="bg-black text-white">
      <HeroSlider />
      <NowPlaying />
      <Trending />
      <LastPartinhome />
    </div>
  );
}

export default Home;
