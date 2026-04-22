import React from "react";
import Image from "next/image";

const images = [
  "/gallery/1.jpg",
  "/gallery/2.jpg",
  "/gallery/3.jpg",
  "/gallery/4.jpg",
  "/gallery/5.jpg",
  "/gallery/6.jpg",
  "/gallery/7.jpg",
  "/gallery/8.jpg",
];

const Gallery = () => {
  return (
    <section className="w-full py-20 bg-[#F0BDD0]">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-sm tracking-[0.3em] text-[#3A6EA5] uppercase">
          Our Gallery
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-semibold heading text-black">
          Moments We Captured
        </h2>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl group"
          >
            <Image
              src={src}
              alt={`gallery-${index}`}
              width={500}
              height={500}
              className="h-72 w-full object-cover transform group-hover:scale-110 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;