import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    alt: "Tech event with speakers",
    category: "Technical",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    alt: "Concert with crowd",
    category: "Cultural",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80",
    alt: "DJ night event",
    category: "DJ Night",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
    alt: "Workshop session",
    category: "Technical",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80",
    alt: "Cultural performance",
    category: "Cultural",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80",
    alt: "Music concert",
    category: "Concert",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
    alt: "Presentation",
    category: "Technical",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    alt: "Festival crowd",
    category: "Cultural",
  },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Technical", "Cultural", "DJ Night", "Concert"];

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === filteredImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="gallery" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-glow-magenta/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-glow-cyan/10 rounded-full blur-[100px]" />

      <div className="container relative z-10 px-4">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-accent font-medium text-primary mb-4">
            <Images className="w-4 h-4" />
            Memories
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-wide">
            <span className="gradient-text">EVENT</span> GALLERY
          </h2>
          <p className="text-muted-foreground font-accent max-w-xl mx-auto text-sm md:text-base">
            Glimpses from our previous editions
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-full font-accent text-sm transition-all duration-300 ${
                filter === category
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "glass-card hover:bg-glass/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer glass-card"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-2 py-1 rounded-full text-xs font-accent bg-primary/80 text-primary-foreground">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div 
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full glass-card hover:bg-glass/60 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
              className="absolute left-2 md:left-6 p-2 md:p-3 rounded-full glass-card hover:bg-glass/60 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
              className="absolute right-2 md:right-6 p-2 md:p-3 rounded-full glass-card hover:bg-glass/60 transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Image */}
            <div 
              className="max-w-4xl max-h-[80vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].alt}
                className="w-full h-full object-contain rounded-xl"
              />
              <div className="text-center mt-4">
                <span className="inline-block px-3 py-1.5 rounded-full text-sm font-accent bg-primary/20 text-primary">
                  {filteredImages[selectedImage].category}
                </span>
                <p className="text-muted-foreground mt-2 font-accent text-sm">
                  {selectedImage + 1} / {filteredImages.length}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;
