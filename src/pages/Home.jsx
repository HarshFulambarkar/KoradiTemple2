import About from "./About";
import Gallery from "./Gallery";
import Hero from "./Hero";
import Modules from "./Modules";
import Menus from "./Menus";

export default function Home() {
  return (
    <div
      className="min-h-screen w-full bg-no-repeat bg-cover bg-fixed bg-center"
      style={{
        backgroundImage: "url('/images/newbannerkoradi.png')",
      }}
    >
      {/* Sections */}
      <Menus />
      <Hero />
      <About />
      <Modules />
      <Gallery />
    </div>
  );
}