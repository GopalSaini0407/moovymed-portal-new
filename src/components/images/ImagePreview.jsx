import React from "react";
import { FaPlus, FaTimes } from "react-icons/fa";

export default function ImagePreview({ imageUrl, onAdd, onRemove, fileInputRef, onFileSelect }) {
  return (
    <div className="w-full max-w-md bg-gray-100 rounded-2xl p-4 flex flex-col items-center">
      <div className="w-full h-64 bg-white rounded-xl overflow-hidden flex items-center justify-center border border-gray-200">
        {imageUrl ? (
          <img src={imageUrl} alt="Preview" className="object-cover w-full h-full" />
        ) : (
          <div className="text-gray-400 text-center p-6">
            <div className="text-3xl">🖼️</div>
            <div className="mt-2">No image</div>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,application/pdf"
          className="hidden"
          onChange={onFileSelect}
        />
        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          <FaPlus /> Add content
        </button>

        <button
          onClick={onRemove}
          className="flex items-center gap-2 border border-gray-200 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50"
        >
          <FaTimes /> Remove
        </button>
      </div>
    </div>
  );
}
