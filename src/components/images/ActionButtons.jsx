// src/components/ActionButtons.jsx
import React from "react";
import { FaEdit, FaSave, FaPlus, FaTrash } from "react-icons/fa";

export default function ActionButtons({ editing, onEdit, onSave, onAdd, onDelete }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-6">
      {!editing ? (
        <button
          onClick={onEdit}
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-700"
        >
          <FaEdit /> Edit
        </button>
      ) : (
        <button
          onClick={onSave}
          className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700"
        >
          <FaSave /> Save
        </button>
      )}

      <button
        onClick={onAdd}
        className="flex items-center gap-2 bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600"
      >
        <FaPlus /> Add
      </button>

      <button
        onClick={onDelete}
        className="flex items-center gap-2 bg-red-500 text-white px-5 py-2 rounded-md hover:bg-red-600"
      >
        <FaTrash /> Delete
      </button>
    </div>
  );
}
