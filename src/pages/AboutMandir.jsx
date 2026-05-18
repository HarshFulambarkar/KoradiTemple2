import React, { useRef, useState, useEffect } from 'react';
import deviMataImage from '../assets/images/devi-mata-image.jpg';

// Import all gallery images
import galleryImg1 from '../assets/images/galleryImg1.jpg';
import galleryImg2 from '../assets/images/galleryImg2.jpg';
import galleryImg3 from '../assets/images/galleryImg3.jpg';
import galleryImg4 from '../assets/images/galleryImg4.jpg';
import galleryImg5 from '../assets/images/galleryImg5.jpg';
import galleryImg6 from '../assets/images/galleryImg6.jpg';
import galleryImg7 from '../assets/images/galleryImg7.jpg';
import galleryImg8 from '../assets/images/galleryImg8.jpg';
import galleryImg9 from '../assets/images/galleryImg9.jpg';
import galleryImg10 from '../assets/images/galleryImg10.jpg';

const AboutMandir = () => {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollInterval = useRef(null);
  
  // Array of all gallery images
  const galleryImages = [
    galleryImg1, galleryImg2, galleryImg3, galleryImg4, galleryImg5,
    galleryImg6, galleryImg7, galleryImg8, galleryImg9, galleryImg10
  ];

  // Scroll to update current index
  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollPosition = carouselRef.current.scrollLeft;
      const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
      const gap = 20; // gap between items
      const newIndex = Math.round(scrollPosition / (itemWidth + gap));
      setCurrentIndex(newIndex);
    }
  };

  // Auto-scroll function
  const startAutoScroll = () => {
    if (autoScrollInterval.current) {
      clearInterval(autoScrollInterval.current);
    }
    
    autoScrollInterval.current = setInterval(() => {
      if (carouselRef.current && isAutoScrolling) {
        const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
        const gap = 20;
        const scrollAmount = itemWidth + gap;
        const maxScroll = carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
        let newScrollPosition = carouselRef.current.scrollLeft + scrollAmount;
        
        // Reset to start when reaching the end
        if (newScrollPosition >= maxScroll) {
          newScrollPosition = 0;
        }
        
        carouselRef.current.scrollTo({
          left: newScrollPosition,
          behavior: 'smooth'
        });
      }
    }, 3000); // Scroll every 3 seconds
  };

  // Stop auto-scroll
  const stopAutoScroll = () => {
    if (autoScrollInterval.current) {
      clearInterval(autoScrollInterval.current);
      autoScrollInterval.current = null;
    }
  };

  // Handle manual scroll navigation
  const scroll = (direction) => {
    // Stop auto-scroll temporarily when user interacts
    setIsAutoScrolling(false);
    stopAutoScroll();
    
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
      const gap = 20;
      const scrollAmount = direction === 'left' ? -(itemWidth + gap) : (itemWidth + gap);
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
    
    // Restart auto-scroll after 5 seconds of inactivity
    setTimeout(() => {
      setIsAutoScrolling(true);
      startAutoScroll();
    }, 5000);
  };

  // Handle dot click navigation
  const goToSlide = (index) => {
    setIsAutoScrolling(false);
    stopAutoScroll();
    
    if (carouselRef.current) {
      const itemWidth = carouselRef.current.children[0]?.offsetWidth || 300;
      const gap = 20;
      carouselRef.current.scrollTo({
        left: index * (itemWidth + gap),
        behavior: 'smooth'
      });
    }
    
    setTimeout(() => {
      setIsAutoScrolling(true);
      startAutoScroll();
    }, 5000);
  };

  // Start auto-scroll on component mount
  useEffect(() => {
    startAutoScroll();
    
    // Cleanup on unmount
    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current);
      }
    };
  }, []);

  // Add scroll event listener
  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', handleScroll);
      return () => carousel.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section
      className="min-h-screen w-full bg-no-repeat bg-cover bg-fixed bg-center relative pt-10"
      style={{ backgroundImage: "url('/images/homebg.png')" }}
    >
      {/* Main Content */}
      <main id="main-content" className="max-w-7xl mx-auto px-4 py-12 mt-20">
        {/* Mahatmya Katha Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-amber-800 border-b-4 border-amber-600 inline-block pb-2 mb-6">
            Mahatmya Katha – The History And Background
          </h2>
          <div className="border-b border-gray-200 my-4"></div>

          <div className="flex flex-col md:flex-row gap-8 mt-6">
            {/* Image */}
            <div className="md:w-1/2">
              <img 
                src={deviMataImage} 
                alt="Devi Mata Idol" 
                className="rounded-lg shadow-md w-full object-cover"
              />
            </div>
            {/* Text */}
            <div className="md:w-1/2 space-y-4 text-white leading-relaxed">
              <p>
                In the previous era, Koradi was known as Jakhapur, the king of Jakhapur Raja Jholan, had seven children – Janoba, Nanoba, Banoba, Bairoba, Khairoba, Agnoba, Dattasur. The king was unhappy as he had no daughter. He performed Yagya, Havan, Puja, Tapashchrya and pleased the gods and requested them to bless him a Daughter. A daughter with divine beauty was born. After seeing his daughter for the first time, the king felt that Adi Shakti manifested in the form of his daughter.
              </p>
              <p>
                The king of Jholan had various experiences of the divine Shakti who was born as his daughter. She had given him appropriate guidance which had made decision making easier for him. she had shown great visionary support in difficult times.
              </p>
            </div>
          </div>

          {/* More Text */}
          <div className="mt-8 space-y-4 text-white leading-relaxed">
            <p>
              Once in a war when she accompanied the king, she had shown great justice towards the king as well as his opponents. The king once again realized the power of that divine Shakti. While returning from the war, Jakhumai being the divine Shakti decided to stop at the place where the sun would set. That place is regarded as Jakhapur (now Koradi). The moorti (idol) is believed to be 'Swayambhu' – manifested one, as nobody installed it.
            </p>
            <p>
              The surroundings consist of a Kund and Goumukh. There is a natural stream of cool water. Stones of Rangoli are still found in this area.
            </p>
            <p>
              The architectural beauty of the shrine finely showcases the ancient roots of the mandir. People are believed to succeed in the four components of good life- Arth, Dharma, Kaam, moksha with the blessing of Devi Jakhumai.
            </p>
          </div>
        </div>

        {/* Image Carousel Section */}
        <div className="my-16">
          <h3 className="text-2xl font-semibold text-amber-800 mb-6 text-center">Temple Gallery</h3>
          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <div 
                ref={carouselRef}
                className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
                style={{ 
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none',
                  WebkitOverflowScrolling: 'touch'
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
              onClick={() => scroll('left')}
              aria-label="Previous images"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10"
              onClick={() => scroll('right')}
              aria-label="Next images"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          {/* Pagination Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {galleryImages.map((_, i) => (
              <button 
                key={i} 
                onClick={() => goToSlide(i)}
                className={`transition-all duration-200 ${
                  currentIndex === i 
                    ? 'bg-amber-600 w-6 h-2.5 rounded-full' 
                    : 'bg-gray-400 w-2 h-2 rounded-full hover:bg-amber-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          
          {/* Auto-scroll indicator */}
          {isAutoScrolling && (
            <div className="text-center mt-4 text-sm text-gray-500 animate-pulse">
              ✨ जय जगदंब ✨
            </div>
          )}
        </div>
      </main>

      {/* Sticky Timings Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button className="bg-amber-700 text-white px-4 py-2 rounded-full shadow-lg hover:bg-amber-800 transition-all duration-200 hover:scale-105">
          Mandir Timings
        </button>
      </div>

      {/* Add styles for hide scrollbar and smooth animations */}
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
    </section>
  );
};

export default AboutMandir;