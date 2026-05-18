import React, { useRef, useState, useEffect } from "react";

// Import all gallery images (same set as in AboutMandir)
import galleryImg1 from "../assets/images/galleryImg1.jpg";
import galleryImg2 from "../assets/images/galleryImg2.jpg";
import galleryImg3 from "../assets/images/galleryImg3.jpg";
import galleryImg4 from "../assets/images/galleryImg4.jpg";
import galleryImg5 from "../assets/images/galleryImg5.jpg";
import galleryImg6 from "../assets/images/galleryImg6.jpg";
import galleryImg7 from "../assets/images/galleryImg7.jpg";
import galleryImg8 from "../assets/images/galleryImg8.jpg";
import galleryImg9 from "../assets/images/galleryImg9.jpg";
import galleryImg10 from "../assets/images/galleryImg10.jpg";

export default function Gallery() {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollInterval = useRef(null);

  const galleryImages = [
    galleryImg1, galleryImg2, galleryImg3, galleryImg4, galleryImg5,
    galleryImg6, galleryImg7, galleryImg8, galleryImg9, galleryImg10
  ];

  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollPosition = carouselRef.current.scrollLeft;
      const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
      const gap = 20;
      const newIndex = Math.round(scrollPosition / (itemWidth + gap));
      setCurrentIndex(newIndex);
    }
  };

  const startAutoScroll = () => {
    if (autoScrollInterval.current) clearInterval(autoScrollInterval.current);
    autoScrollInterval.current = setInterval(() => {
      if (carouselRef.current && isAutoScrolling) {
        const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
        const gap = 20;
        const scrollAmount = itemWidth + gap;
        const maxScroll = carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
        let newScrollPosition = carouselRef.current.scrollLeft + scrollAmount;
        if (newScrollPosition >= maxScroll) newScrollPosition = 0;
        carouselRef.current.scrollTo({ left: newScrollPosition, behavior: "smooth" });
      }
    }, 3000);
  };

  const stopAutoScroll = () => {
    if (autoScrollInterval.current) {
      clearInterval(autoScrollInterval.current);
      autoScrollInterval.current = null;
    }
  };

  const scroll = (direction) => {
    setIsAutoScrolling(false);
    stopAutoScroll();
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
      const gap = 20;
      const scrollAmount = direction === "left" ? -(itemWidth + gap) : itemWidth + gap;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
    setTimeout(() => {
      setIsAutoScrolling(true);
      startAutoScroll();
    }, 5000);
  };

  const goToSlide = (index) => {
    setIsAutoScrolling(false);
    stopAutoScroll();
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
      const gap = 20;
      carouselRef.current.scrollTo({ left: index * (itemWidth + gap), behavior: "smooth" });
    }
    setTimeout(() => {
      setIsAutoScrolling(true);
      startAutoScroll();
    }, 5000);
  };

  useEffect(() => {
    startAutoScroll();
    return () => {
      if (autoScrollInterval.current) clearInterval(autoScrollInterval.current);
    };
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener("scroll", handleScroll);
      return () => carousel.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (
    <div className="py-12 px-6 text-center">
      <h2 className="text-3xl font-semibold mb-8 text-orange-600">Temple Gallery</h2>

      <div className="relative max-w-7xl mx-auto">
        <div className="overflow-hidden rounded-lg">
          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {galleryImages.map((img, idx) => (
              <div key={idx} className="snap-start shrink-0 w-72 md:w-96">
                <img
                  src={img}
                  alt={`Temple view ${idx + 1}`}
                  className="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10"
          onClick={() => scroll("left")}
          aria-label="Previous images"
        >
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10"
          onClick={() => scroll("right")}
          aria-label="Next images"
        >
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {galleryImages.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`transition-all duration-200 ${
                currentIndex === i
                  ? "bg-amber-600 w-6 h-2.5 rounded-full"
                  : "bg-gray-400 w-2 h-2 rounded-full hover:bg-amber-400"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Auto-scroll indicator */}
        {isAutoScrolling && (
          <div className="text-center mt-4 text-sm text-orange-700 animate-pulse">
            ✨ जय जगदंब ✨
          </div>
        )}
      </div>

      {/* Hide scrollbar styles */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}