import React from "react";

export default function Hero() {
  return (
    <div className="relative w-full h-[400px] md:h-[600px] lg:h-[700px]">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-contain"
        style={{
          backgroundImage: "url('/images/newbannerkoradi.png')",
        }}
      ></div>      
    
      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-white text-center">
        <div></div>
      </div>
    </div>
  );
}