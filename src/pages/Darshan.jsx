import React, { useState } from "react";

const Darshan = () => {
  const [images] = useState([
    {
      src: "https://koraditemple.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-13-at-8.08.31-AM-scaled.jpeg",
      caption: "15 April 2026",
    },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  const goToPrevious = () => {
    if (hasMultipleImages) {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
    }
  };

  const goToNext = () => {
    if (hasMultipleImages) {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const videoId = "ZoNX0xbw4Z8";
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}&controls=1&rel=0&playsinline=1`;

  return (
    <section  className="min-h-screen w-full bg-no-repeat bg-cover bg-fixed bg-center relative pt-10"
      style={{ backgroundImage: "url('/images/homebg.png')" }}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT */}
          <div className="rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition mt-20">
            <div className="p-6">
              <h4 className="text-2xl md:text-3xl font-bold text-center uppercase">
                LIVE DEVI DARSHAN
              </h4>

              <div className="flex justify-center my-3">
                <div className="w-20 h-1 bg-red-500 rounded-full"></div>
              </div>

              <div className="aspect-video mt-4 rounded-lg overflow-hidden bg-black">
                <iframe
                  className="w-full h-full"
                  src={youtubeEmbedUrl}
                  title="Live Devi Darshan"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>

              <p className="text-xs text-center mt-3 text-black">
                Live darshan from Koradi Mandir
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition  mt-20">
            <div className="p-6">
              <h4 className="text-2xl md:text-3xl font-bold text-center uppercase">
                DAILY DARSHAN
              </h4>

              <div className="flex justify-center my-3">
                <div className="w-20 h-1 bg-red-500 rounded-full"></div>
              </div>

              <div className="relative mt-4">
                <img
                  src={"/images/DailyImage.jpeg"}
                  alt="darshan"
                  className="w-full max-h-[400px] min-h-[300px] object-cover rounded-lg"
                />

                {hasMultipleImages && (
                  <>
                    <button
                      onClick={goToPrevious}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
                    >
                      ◀
                    </button>

                    <button
                      onClick={goToNext}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
                    >
                      ▶
                    </button>
                  </>
                )}
              </div>

              {/* Caption */}
              <div className="text-center mt-4">
                <span className="bg-red-50 text-red-700 px-4 py-1 rounded-full text-sm">
                  {images[currentIndex].caption}
                </span>
              </div>

              {/* Dots */}
              {hasMultipleImages && (
                <div className="flex justify-center gap-2 mt-4">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`rounded-full ${
                        idx === currentIndex
                          ? "w-8 h-2 bg-red-500"
                          : "w-2 h-2 bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Darshan;