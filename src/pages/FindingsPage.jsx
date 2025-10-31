import React, { useState } from "react";
import { FaArrowLeft, FaPlus } from "react-icons/fa";

export default function FindingsPage() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setFiles([...files, ...newFiles]);
  };

  const handleBack = () => {
    console.log("Back clicked");
    // navigate(-1) use kar sakte ho react-router me
  };

  return (
    <div id="main-content" className="w-full min-h-screen bg-gray-50 py-6">
      <div className="max-w-5xl mx-auto bg-white shadow-sm rounded-xl p-6 mb-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-lg font-medium"
          >
            <FaArrowLeft /> Back
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
            <img
              src="/static/media/Icon-Befunde.2cf9aa9b.svg"
              alt="Icon"
              className="w-8 h-8"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">Findings</h2>
            <p className="text-gray-500">
              Ambulatory and inpatient doctor’s letters, lab results, reports
              and documentation
            </p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-10 bg-gray-50">
          <label
            htmlFor="fileUpload"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg cursor-pointer transition"
            title="Upload a photo, document, or file"
          >
            Add content <FaPlus className="text-white" />
          </label>
          <input
            id="fileUpload"
            type="file"
            multiple
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Preview Section */}
        {files.length > 0 && (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {files.map((file, index) => (
              <div
                key={index}
                className="relative group border rounded-lg overflow-hidden shadow-sm"
              >
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="object-cover w-full h-32"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm transition">
                  {file.name}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
