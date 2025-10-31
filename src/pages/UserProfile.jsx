import React, { useState } from "react";
import { FaArrowLeft, FaCheck } from "react-icons/fa";

export default function UserProfile() {
  const [name, setName] = useState("ram");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Profile saved! Name: ${name}`);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Back button */}
      <button
        onClick={() => window.history.back()}
        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-6"
      >
        <FaArrowLeft /> Back
      </button>

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-semibold text-gray-900">User profile</h2>
        <p className="text-gray-600 mt-1">Manage your profile</p>
      </div>

      {/* Form */}
      <form
        autoComplete="off"
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
      >
        {/* Name Field */}
        <div className="mb-6">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 border border-indigo-500 text-indigo-600 px-5 py-2 rounded-md text-sm font-semibold hover:bg-indigo-50 transition"
        >
          <FaCheck /> Save
        </button>
      </form>
    </div>
  );
}
