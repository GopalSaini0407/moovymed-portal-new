import React, { useState } from "react";
import { FaArrowLeft, FaTimes } from "react-icons/fa";

export default function TagSettings() {
  const [tags, setTags] = useState([
    "Allergies",
    "Anesthesiology",
    "Dermatology",
    "General Medicine / Family Doctor",
    "new medical",
    "Surgery",
    "test",
  ]);

  const handleDelete = (tag) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleAdd = () => {
    const newTag = prompt("Enter new tag name:");
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Back button */}
      <button
        onClick={() => window.history.back()}
        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-4"
      >
        <FaArrowLeft /> Back
      </button>

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-semibold text-gray-900">Tag Settings</h2>
        <p className="text-gray-600 mt-1">
          Manage and edit your Tags here.
        </p>
      </div>

      {/* Add Tag Button */}
      <div className="mb-6">
        <button
          onClick={handleAdd}
          className="border border-gray-300 px-4 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
        >
          Add Tag
        </button>
      </div>

      {/* Tag List */}
      <div className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <div
            key={tag}
            className="flex items-center bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium cursor-pointer hover:bg-indigo-200 transition"
            title="Click to edit"
          >
            {tag}
            <FaTimes
              className="ml-2 cursor-pointer hover:text-red-500"
              onClick={() => handleDelete(tag)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
