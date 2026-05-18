import React from "react";

export default function Hero() {
  return (
    <section className="relative w-full h-[400px] md:h-[600px] lg:h-[700px]">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-contain"
        style={{
          backgroundImage: "url('/images/newbannerkoradi.png')",
        }}
      ></div>

      {/* Dark + Warm Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div> */}

      {/* Soft Radial Glow */}
      {/* <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-orange-500/20 blur-[120px] rounded-full"></div> */}

      {/* Floating OM Image */}
      <img
        src="/images/OmImage3.png"
        alt="Om"
        className="absolute bottom-6 right-6 md:bottom-12 md:right-12 
                   w-[40px] md:w-[80px] lg:w-[80px] 
                   object-contain 
                   animate-float drop-shadow-[0_0_30px_rgba(255,140,0,0.7)]"
      />

      {/* Content */}
      {/* <div className="relative z-10 flex items-center h-full px-6 md:px-16">
        <div className="text-white max-w-xl animate-fadeInUp">
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Shri Mahalaxmi Jagdamba
          </h1>

          <p className="mt-4 text-sm md:text-lg text-gray-200">
            Koradi, Nagpur — Experience divine peace and spiritual energy.
          </p>

          <button className="mt-6 px-6 py-3 bg-orange-500 hover:bg-orange-600 transition rounded-full shadow-lg">
            Explore Darshan
          </button>

        </div>
      </div> */}
    </section>
  );
}