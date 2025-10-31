import React from 'react'
import Button from "../Button";
import { logout } from "../../features/auth/AuthSlice"
import { useDispatch} from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import FeedbackButton from "../feedback/FeedbackButton"

export default function DashboardNavbar() {
    const dispatch = useDispatch();
    const navigate=useNavigate()

    const handleLogout = () => {
        dispatch(logout());
        toast.info("You have been logged out");
        navigate("/login");
      };
  return (
    <>
       <header className="bg-white shadow-sm relative">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <img 
                  src="https://portal.moovymed.de/static/media/Logo.3f6f8480.svg" 
                  alt="Logo" 
                  className="h-12"
                />
              </a>
            </div>
            <Button text="click me"/>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-end space-x-4">
              <div className="hidden md:flex items-center space-x-2">
                {/* Feedback Button */}
                <button 
                  className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                >
                  <span className="mr-2">
                    <img 
                      src="https://portal.moovymed.de/static/media/Icon-Menu-Feedback.d454e81a.svg" 
                      alt="Feedback" 
                      className="w-5 h-5"
                    />
                  </span>
                  <FeedbackButton/>
                </button>

                {/* Settings Button */}
                <button 
                  onClick={()=>navigate("/settings")}
                  className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                >
                  <span className="mr-2">
                    <img 
                      src="https://portal.moovymed.de/static/media/Icon-Menu-Anwendungen.dada834e.svg" 
                      alt="Settings" 
                      className="w-5 h-5"
                    />
                  </span>
                  Settings
                </button>

                {/* Search Button */}
                <button 
                  onClick={() => document.getElementById("search-input")?.focus()}
                  className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                >
                  <span className="mr-2">
                    <img 
                      src="https://portal.moovymed.de/static/media/Icon-Menu-Suche.8f6be80d.svg" 
                      alt="Search" 
                      className="w-5 h-5"
                    />
                  </span>
                  Search
                </button>

                {/* Logout Button */}
                <button 
                  onClick={handleLogout}
                  className="flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                >
                  <span className="mr-2">
                    <svg className="w-5 h-5" focusable="false" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path>
                    </svg>
                  </span>
                  Logout
                </button>
              </div>

              {/* Language Selector */}
              <button 
                onClick={() => toast.info("Language selection coming soon!")}
                className="p-2 text-gray-600 hover:text-gray-900 flex items-center gap-1"
              >
                <svg 
                  className="w-5 h-5" 
                  focusable="false" 
                  viewBox="0 0 24 24" 
                  aria-hidden="true"
                >
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"></path>
                </svg>
                <svg 
                  className="w-5 h-5" 
                  focusable="false" 
                  viewBox="0 0 24 24" 
                  aria-hidden="true"
                >
                  <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
