// src/components/ImageForm.jsx
import React from "react";

export default function ImageForm({ title, category, notes, editing, onChange }) {
  return (
    <div className="space-y-4">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          name="title"
          value={title}
          onChange={onChange}
          disabled={!editing}
          placeholder="Enter title"
          className={`w-full rounded-md border px-3 py-2 text-sm ${
            editing
              ? "border-gray-300 focus:ring-2 focus:ring-indigo-300"
              : "bg-gray-50 border-gray-200"
          }`}
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <input
          type="text"
          name="category"
          value={category}
          onChange={onChange}
          disabled={!editing}
          placeholder="Enter category"
          className={`w-full rounded-md border px-3 py-2 text-sm ${
            editing
              ? "border-gray-300 focus:ring-2 focus:ring-indigo-300"
              : "bg-gray-50 border-gray-200"
          }`}
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          name="notes"
          value={notes}
          onChange={onChange}
          disabled={!editing}
          placeholder="Add notes here..."
          rows={4}
          className={`w-full rounded-md border px-3 py-2 text-sm ${
            editing
              ? "border-gray-300 focus:ring-2 focus:ring-indigo-300"
              : "bg-gray-50 border-gray-200"
          }`}
        ></textarea>
      </div>
    </div>
  );
}
