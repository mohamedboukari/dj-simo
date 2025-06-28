"use client";

import { motion } from "framer-motion";

interface VideoModalProps {
  selectedVideo: string | null;
  onClose: () => void;
}

export default function VideoModal({
  selectedVideo,
  onClose,
}: VideoModalProps) {
  if (!selectedVideo) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.5 }}
        className="relative max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <video controls autoPlay className="w-full rounded-lg">
          <source src={selectedVideo} type="video/mp4" />
        </video>
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white text-2xl hover:text-pink-400"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}
