"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-4">

      {/* Main Image */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">

        <div className="relative h-[460px]">

          <Image
            src={images[selectedImage]}
            alt={productName}
            fill
            priority
            className="object-contain p-6 transition duration-300 hover:scale-105"
          />

        </div>

      </div>

      {/* Thumbnails */}

      <div className="grid grid-cols-4 gap-3">

        {images.map((image, index) => (

          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`overflow-hidden rounded-xl border-2 transition ${
              selectedImage === index
                ? "border-[#0099D8]"
                : "border-slate-200 hover:border-[#0099D8]"
            }`}
          >

            <div className="relative h-24">

              <Image
                src={image}
                alt={`${productName}-${index}`}
                fill
                className="object-contain p-2"
              />

            </div>

          </button>

        ))}

      </div>

    </div>
  );
}