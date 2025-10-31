import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/navbar/DashboardNavbar";
const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [searchValue, setSearchValue] = useState("");
  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);

  // Mock categories data with icons and counts (same as your original)
  const categories = [
    { name: "Findings", icon: "https://portal.moovymed.de/static/media/Icon-Befunde.2cf9aa9b.svg", count: null },
    { name: "Images", icon: "https://portal.moovymed.de/static/media/Icon-Bilder.d823b11a.svg", count: 2 },
    { name: "Medications", icon: "https://portal.moovymed.de/static/media/Icon-Medikamente.e497a923.svg", count: 1 },
    { name: "Moovies", icon: "https://portal.moovymed.de/static/media/Icon-Moovies.2e84e568.svg", count: 2 },
    { name: "Passports / IDs", icon: "https://portal.moovymed.de/static/media/Icon-Pass.52f3f1ca.svg", count: 1 },
    { name: "Communication", icon: "https://portal.moovymed.de/static/media/Icon-Kommunikation.a36800ee.svg", count: 1 },
    { name: "Finances", icon: "https://portal.moovymed.de/static/media/Icon-Finanzen.7336963c.svg", count: null },
    { name: "Medical Network", icon: "https://portal.moovymed.de/static/media/Icon-med-Netzwerke.2c34870c.svg", count: null },
    { name: "Legal Documents", icon: "https://portal.moovymed.de/static/media/Icon-Jur-Dokumente.328c16ad.svg", count: null },
    { name: "Medical Library", icon: "https://portal.moovymed.de/static/media/Icon-Bibliothek.c6d31ab0.svg", count: 1 },
    { name: "Emergency Information", icon: "https://portal.moovymed.de/static/media/Icon-Live-Safer.960bd5f7.svg", count: null }
  ];

  // useEffect(() => {
  //   // Check if user is authenticated
  //   if (!user) {
  //     navigate("/login");
  //   }
  // }, [user, navigate]);



  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(prev => [...prev, ...files]);
    setShowUploadPanel(true);
    toast.success(`${files.length} file(s) uploaded successfully!`);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    toast.info("File removed");
  };

  const handleSearch = (e) => {
    setSearchValue(e.target.value);
    // Implement search functionality here
  };

  const clearSearch = () => {
    setSearchValue("");
  };

  const handleCategoryClick = (categoryName) => {
    toast.info(`Opening ${categoryName} category`);
    // Navigate to category page or show category content
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
     <DashboardNavbar/>

      {/* Main Content */}
      <main className="flex-grow  px-4 py-8 "
        style={{
          background: "linear-gradient(45deg, rgba(196,27,104,1) 0%, rgba(100,189,254,1) 50%, rgb(45 199 183) 100%)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      
      >
        {/* Welcome Message */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-white">
           Hello, Username
          </h2>
          {user && (
            <p className="text-gray-600 mt-2">
              Hello, <span className="font-medium">{user.username || user.email}</span>!
            </p>
          )}
        </div>

        {/* Add Content Button */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="bg-white text-blue-600 px-8 py-4 rounded-full shadow-lg transition flex items-center space-x-2 cursor-pointer"
              title="Upload a photo, document, or file."
            >
              <span>Add content</span>
              <span className="flex items-center">
                <img 
                  src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMC43MzciIGhlaWdodD0iMzEuNjYiIHZpZXdCb3g9IjAgMCAzMC43MzcgMzEuNjYiPgogICAgPGRlZnM+CiAgICAgICAgPHN0eWxlPi5he2ZpbGw6bm9uZTtzdHJva2U6IzAwNTc5ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDoxMDt9PC9zdHlsZT4KICAgIDwvZGVmcz4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjcxNiAtMS4wODQpIj4KICAgICAgICA8cGF0aCBjbGFzcz0iYSIKICAgICAgICAgICAgICBkPSJNMTUuOTUsMzIuMjQ0YS43MDcuNzA3LDAsMCwxLS43MDctLjcwN1YxOS4yOTNhLjcwNy43MDcsMCwwLDAtLjcwNy0uNzA3SDIuOTIzYS43MDcuNzA3LDAsMCwxLS43MDctLjcwN1YxNS44MzRhLjcwNy43MDcsMCwwLDEsLjcwNy0uNzA3SDE0LjUzNWEuNzA4LjcwOCwwLDAsMCwuNzA3LS43MDdWMi4yOTFhLjcwNy43MDcsMCwwLDEsLjcwNy0uNzA3aDIuMjc0YS43MDguNzA4LDAsMCwxLC43MDcuNzA3VjE0LjQyYS43MDcuNzA3LDAsMCwwLC43MDcuNzA3SDMxLjI0NmEuNzA3LjcwNywwLDAsMSwuNzA3LjcwN3YyLjA0NGEuNzA3LjcwNywwLDAsMS0uNzA3LjcwN0gxOS42MzhhLjcwNy43MDcsMCwwLDAtLjcwNy43MDd2OS4yNjEiCiAgICAgICAgICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAwKSIvPgogICAgPC9nPgo8L3N2Zz4K" 
                  alt="Upload" 
                  className="w-6 h-6"
                />
              </span>
            </label>
          </div>
        </div>

        {/* Upload Panel */}
        {showUploadPanel && (
          <div className="mb-6 backdrop-blur-lg bg-white/75 rounded-2xl p-4 border border-gray-200">
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-700">Uploaded and not assigned</span>
            </div>
            <div className="flex overflow-auto space-x-4">
              {selectedFiles.length > 0 ? (
                selectedFiles.map((file, index) => (
                  <div key={index} className="flex-shrink-0 w-32">
                    <div className="bg-white rounded-lg p-3 shadow-sm border">
                      <div className="text-center mb-2">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                          <span className="text-blue-600 text-xs font-medium">
                            {file.name.split('.').pop()?.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 truncate text-center" title={file.name}>
                        {file.name}
                      </p>
                      <button
                        onClick={() => removeFile(index)}
                        className="w-full mt-2 text-xs text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-8 w-full">
                  No files uploaded yet
                </div>
              )}
            </div>
          </div>
        )}

        <div className="space-y-6">
          {/* Tag Search Section */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-700">Tag Search</span>
            </div>
            <div className="relative">
              <div className="relative">
                <input
                  id="search-input"
                  type="text"
                  placeholder="Filter by tag"
                  value={searchValue}
                  onChange={handleSearch}
                  className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {searchValue && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-12 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    title="Clear"
                  >
                    <svg className="w-5 h-5" focusable="false" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path>
                    </svg>
                  </button>
                )}
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <svg className="w-5 h-5" focusable="false" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 10l5 5 5-5z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Categories Section */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="text-center mb-6">
              <span className="text-sm font-medium text-gray-700">Categories</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {categories.map((category, index) => (
                <div
                  key={index}
                  onClick={() => handleCategoryClick(category.name)}
                  className="bg-gray-50 hover:bg-blue-50 rounded-xl p-4 text-center cursor-pointer transition border border-transparent hover:border-blue-200 group"
              >
                  <div className="flex justify-center mb-2">
                    <div className="w-25 h-25 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition"
                      style={{
                        background: "linear-gradient(45deg, rgba(196,27,104,1) 0%, rgba(100,189,254,1) 50%, rgb(45 199 183) 100%)",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                      }}
                    >
                      <img 
                        src={category.icon} 
                        alt={category.name}
                        className="w-18 h-18"
                      />
                    </div>
                  </div>
                  <div className="text-gray-600 font-medium text-sm mb-1">
                    {category.name}
                  </div>
                  {category.count !== null && (
                    <div className="text-blue-600 text-xs font-semibold">
                      {category.count} item(s)
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            <a href="/legal" className="text-sm text-gray-600 hover:text-gray-900 transition">
              Legal
            </a>
            <span className="text-sm text-gray-600">|</span>
            <a href="/privacy" className="text-sm text-gray-600 hover:text-gray-900 transition">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;