// src/components/sections/ProjectGallery.jsx

import { motion } from "framer-motion";

export default function ProjectGallery({ images = [] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <motion.div
          key={image.src}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
          viewport={{ once: true }}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="p-3 text-sm text-slate-300">{image.label}</div>
        </motion.div>
      ))}
    </div>
  );
}