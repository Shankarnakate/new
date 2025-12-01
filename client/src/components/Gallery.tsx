import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

import img1 from "@assets/IMG_20251130_170516606.jpg";
import img2 from "@assets/image-9.png";
import img3 from "@assets/IMG_20250731_124517247_HDR.jpg";
import img4 from "@assets/IMG_20250729_182148557.jpg";
import img5 from "@assets/IMG_20250505_161848464_HDR_AE.jpg";
import img6 from "@assets/IMG_20250419_174757077_AE.jpg";
import img7 from "@assets/IMG_20250111_135723180_HDR_AE.jpg";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { src: img1, alt: "Balcony Bird Net Installation - Pune", title: "Balcony Net Installation" },
    { src: img2, alt: "80kg Safety Net - GuruKrupa Bird Netting", title: "80kg Safety Net" },
    { src: img3, alt: "Building Exterior Net Installation", title: "Building Exterior Net" },
    { src: img4, alt: "High-Quality Net Mesh Close-up", title: "Premium Net Quality" },
    { src: img5, alt: "Society Duct Pigeon Net - Alandi", title: "Society Duct Net" },
    { src: img6, alt: "Building Safety Net Installation", title: "Building Safety Net" },
    { src: img7, alt: "Window Safety Net - Flat Installation", title: "Window Safety Net" },
  ];

  return (
    <section id="gallery" className="py-16 md:py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Work Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See our professional bird netting installations across Pune. Quality work that speaks for itself.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group"
              onClick={() => setSelectedImage(image.src)}
              data-testid={`gallery-image-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                <div className="w-full p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm font-medium">{image.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 border-0 bg-transparent">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              data-testid="button-close-lightbox"
            >
              <X className="w-5 h-5" />
            </button>
            {selectedImage && (
              <img
                src={selectedImage}
                alt="Gallery image full view"
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
