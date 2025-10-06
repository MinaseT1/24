import { cn } from "@/lib/utils";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  
  const images = [
    "/photo_2025-10-06_10-43-02.jpg",
    "/photo_2025-10-06_10-43-04.jpg",
    "/photo_2025-10-06_10-43-08.jpg",
    "/photo_2025-10-06_10-43-09.jpg",
    "/photo_2025-10-06_10-43-14.jpg",
  ];

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900&display=swap');
    
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      
      <section className="w-full flex flex-col items-center justify-start py-12 bg-neutral-950 text-neutral-100">
      
        <div className="max-w-3xl text-center px-4">
          <h1 className="text-3xl font-semibold text-white">Learning To Code</h1>
          <p className="text-sm text-neutral-400 mt-2">
            We Educate Students From Grade 2-8 In Coding Fundamentals, Web Development, And Real-World Projects In the best possible way.
          </p>
        </div>

        {/* Gallery - Desktop */}
        <div className="hidden md:flex items-center gap-2 h-[400px] w-full max-w-5xl mt-10 px-4">
          {images.map((src, idx) => (
            <div
              key={idx}
              className={cn(
                "relative group flex-grow transition-all rounded-lg overflow-hidden h-[400px] duration-700 ease-out cursor-pointer",
                hoveredImage === null ? "w-56" : hoveredImage === idx ? "w-full" : "w-16"
              )}
              onMouseEnter={() => setHoveredImage(idx)}
              onMouseLeave={() => setHoveredImage(null)}
              onClick={() => openModal(idx)}
            >
              <img
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                src={src}
                alt={`Learning activity ${idx + 1}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <div className="text-white text-sm font-medium mb-1">Learning Activity {idx + 1}</div>
                  <div className="text-gray-300 text-xs">Click to view full image</div>
                </div>
              </div>
              <div className="absolute inset-0 ring-2 ring-white/20 ring-opacity-0 group-hover:ring-opacity-100 transition-all duration-500 ease-out rounded-lg"></div>
            </div>
          ))}
        </div>

        {/* Gallery - Mobile */}
        <div className="md:hidden grid grid-cols-2 gap-4 w-full max-w-md mt-10 px-4">
          {images.map((src, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group transform transition-all duration-500 ease-out hover:scale-105 active:scale-95"
              onClick={() => openModal(idx)}
              onTouchStart={() => setHoveredImage(idx)}
              onTouchEnd={() => setHoveredImage(null)}
            >
              <img
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                src={src}
                alt={`Learning activity ${idx + 1}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300 ease-out">
                <div className="absolute bottom-3 left-3 right-3 transform translate-y-2 group-hover:translate-y-0 group-active:translate-y-0 transition-transform duration-300 ease-out">
                  <div className="text-white text-xs font-medium mb-1">Activity {idx + 1}</div>
                  <div className="text-gray-300 text-xs">Tap to view</div>
                </div>
              </div>
              <div className="absolute inset-0 ring-2 ring-white/30 ring-opacity-0 group-hover:ring-opacity-100 group-active:ring-opacity-100 transition-all duration-300 ease-out rounded-xl"></div>
              
              {/* Ripple effect for mobile */}
              <div className="absolute inset-0 bg-white/10 opacity-0 group-active:opacity-100 transition-opacity duration-150 ease-out rounded-xl"></div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="relative max-w-5xl max-h-full w-full h-full flex items-center justify-center">
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 ease-out hover:scale-110 active:scale-95"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Previous button */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 ease-out hover:scale-110 active:scale-95 hover:-translate-x-1"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              {/* Next button */}
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 ease-out hover:scale-110 active:scale-95 hover:translate-x-1"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Image */}
              <div className="relative animate-in zoom-in-95 duration-500 ease-out">
                <img
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  src={images[selectedImage]}
                  alt={`Learning activity ${selectedImage + 1}`}
                />
              </div>

              {/* Image counter */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 animate-in slide-in-from-bottom-4 duration-500 delay-200">
                <span className="text-white text-sm font-medium">
                  {selectedImage + 1} / {images.length}
                </span>
              </div>

              {/* Image title */}
              <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 animate-in slide-in-from-top-4 duration-500 delay-300">
                <span className="text-white text-sm font-medium">
                  Learning Activity {selectedImage + 1}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
