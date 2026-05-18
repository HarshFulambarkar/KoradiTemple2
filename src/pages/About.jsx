import React from "react";

export default function About() {
  const Bgimage = "/images/horizontalimg.jpg"; // from public folder

  return (
    <div
      className="relative text-center bg-cover bg-center"     
    >
      {/* Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm"></div>

      <div className="text-center">
  
  {/* TOP IMAGE */}
  {/* <div className="mb-8">
    <img
      src={Bgimage}
      alt="Temple View"
      className="w-full max-h-[400px] object-cover rounded-xl shadow-lg mx-auto"
    />
  </div> */}

  {/* CONTENT */}
  <div className="relative z-10 max-w-3xl mx-auto">
    <h2 className="text-3xl font-semibold text-orange-600">
      About Temple
    </h2>

    <p className="mt-4 text-gray-700 text-lg leading-relaxed">
      Shri Mahalaxmi Jagdamba Temple, located in Koradi near Nagpur, 
      is one of the most revered spiritual destinations in the Vidarbha region. 
      The temple is dedicated to Goddess Jagdamba, a powerful form of Maa Durga, 
      worshipped by thousands of devotees with deep faith and devotion.
      
      <br /><br />

      The temple is especially vibrant during Navratri, when grand celebrations, 
      aartis, and spiritual programs attract devotees from across Maharashtra. 
      Surrounded by a peaceful and divine atmosphere, the temple offers a 
      perfect place for prayer, meditation, and spiritual connection.
    </p>
  </div>

  {/* BOTTOM IMAGE */}
  {/* <div className="mt-10">
    <img
     src={Bgimage}
      alt="Temple Devotees"
      className="w-full max-h-[400px] object-cover rounded-xl shadow-lg mx-auto"
    />
  </div> */}

</div>
    </div>
  );
}