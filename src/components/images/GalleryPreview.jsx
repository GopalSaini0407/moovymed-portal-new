// src/components/GalleryPreview.jsx
import React from "react";

export default function GalleryPreview({ images, onSelect }) {
  if (!images || images.length === 0) {
    return <p className="text-gray-500 text-sm text-center mt-4">No previews available</p>;
  }

  return (
    <div className="mt-6">
      <h4 className="text-sm font-medium text-gray-700 mb-2">Gallery Preview</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="cursor-pointer rounded-lg overflow-hidden border hover:shadow-md transition"
            onClick={() => onSelect(img)}
          >
            <img
              src={img}
              alt={`Preview ${idx + 1}`}
              className="object-cover w-full h-24 sm:h-32"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
