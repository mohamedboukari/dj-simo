"use client";

import { motion } from "framer-motion";
import { PlayCircle, Camera } from "lucide-react";
import Image from "next/image";

interface GallerySectionProps {
  onVideoSelect: (video: string) => void;
}

export default function GallerySection({ onVideoSelect }: GallerySectionProps) {
  const images = [
    "/imgs/img1.png",
    "/imgs/img2.png",
    "/imgs/img3.png",
    "/imgs/img4.png",
    "/imgs/img5.png",
    "/imgs/img6.png",
    "/imgs/img7.png",
  ];

  const videos = [
    "/vids/vid1.mp4",
    "/vids/vid2.mp4",
    "/vids/vid3.mp4",
    "/vids/vid4.mp4",
    "/vids/vid5.mp4",
    "/vids/vid6.mp4",
    "/vids/vid7.mp4",
    "/vids/vid8.mp4",
    "/vids/vid9.mp4",
    "/vids/vid10.mp4",
    "/vids/vid11.mp4",
  ];

  return (
    <section id="galerie" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Galerie
          </h2>
          <p className="text-xl text-gray-300">
            Découvrez mes animations en images et vidéos
          </p>
        </motion.div>

        {/* Images Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square rounded-xl overflow-hidden"
            >
              <Image
                src={image}
                alt={`DJ Simo Event ${index + 1}`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity">
                <Camera className="absolute bottom-4 right-4 text-white w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {videos.slice(0, 8).map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              onClick={() => onVideoSelect(video)}
            >
              <video className="w-full h-full object-cover">
                <source src={video} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <PlayCircle className="text-white w-12 h-12" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
