import React from "react";
import { FaTimes } from "react-icons/fa";

export default function TagInput({ tags, tagInput, onTagChange, onAddTag, onRemoveTag, editing }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Add tag</label>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm"
          >
            {tag}
            {editing && (
              <button
                type="button"
                onClick={() => onRemoveTag(tag)}
                className="text-indigo-700 hover:text-red-600"
              >
                <FaTimes />
              </button>
            )}
          </span>
        ))}
      </div>

      <div className="flex gap-2 mt-2">
        <input
          value={tagInput}
          onChange={onTagChange}
          placeholder="Add tag"
          disabled={!editing}
          className={`rounded-md border px-3 py-1 text-sm ${
            editing
              ? "border-gray-300 focus:ring-2 focus:ring-indigo-300"
              : "bg-gray-50 border-gray-200"
          }`}
        />
        <button
          type="button"
          onClick={onAddTag}
          disabled={!editing}
          className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm hover:bg-indigo-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}
