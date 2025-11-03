import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import foodThali from '@/assets/food-thali.jpg';
import foodLaalMaas from '@/assets/food-laal-maas.jpg';
import foodDalBaati from '@/assets/food-dal-baati.jpg';
import foodGhevar from '@/assets/food-ghevar.jpg';
import heritageScene from '@/assets/heritage-scene.jpg';
import heroBg from '@/assets/hero-bg.jpg';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { id: 1, src: foodThali, alt: 'Royal Rajasthani Thali', span: 'col-span-2 row-span-2' },
    { id: 2, src: foodLaalMaas, alt: 'Laal Maas', span: 'col-span-1 row-span-1' },
    { id: 3, src: foodDalBaati, alt: 'Dal Baati Churma', span: 'col-span-1 row-span-1' },
    { id: 4, src: heritageScene, alt: 'Heritage Scene', span: 'col-span-2 row-span-1' },
    { id: 5, src: foodGhevar, alt: 'Traditional Ghevar', span: 'col-span-1 row-span-2' },
    { id: 6, src: heroBg, alt: 'Royal Ambiance', span: 'col-span-1 row-span-1' },
    { id: 7, src: foodThali, alt: 'Authentic Flavors', span: 'col-span-1 row-span-1' },
    { id: 8, src: foodLaalMaas, alt: 'Spicy Delights', span: 'col-span-2 row-span-2' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-4">
            Visual <span className="text-primary">Journey</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our royal culinary world
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${image.span}`}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-heading font-semibold text-lg">
                    {image.alt}
                  </p>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <ZoomIn className="h-12 w-12 text-white drop-shadow-lg" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-5xl w-full p-0 bg-transparent border-none">
            <AnimatePresence>
              {selectedImage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative"
                >
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute -top-12 right-0 p-2 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                  <img
                    src={selectedImage}
                    alt="Gallery"
                    className="w-full h-auto rounded-xl shadow-2xl"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </DialogContent>
        </Dialog>
      </div>

      {/* Floating Decorative Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="fixed top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="fixed bottom-20 left-10 w-40 h-40 bg-secondary/10 rounded-full blur-2xl -z-10"
      />
    </div>
  );
};

export default Gallery;
