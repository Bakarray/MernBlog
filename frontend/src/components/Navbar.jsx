import React from "react";
import { useAuth } from "../context/useAuth";
import { useTheme } from "../context/useTheme";
import { Link } from "react-router-dom";
import { CirclePlus, MoonIcon, SunIcon } from "lucide-react";

const Navbar = ({ openModal }) => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link
          to={"/"}
          className="text-2xl font-bold text-primary-light dark:text-primary-dark"
        >
          MernBlog
        </Link>
        <div className="flex items-center space-x-4">
          {user && (
            <Link
              to={"/create"}
              onClick={() => openModal()}
              className="flex items-center text-text-light dark:text-text-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors"
            >
              <CirclePlus className="h-6 w-6 mr-1" />
              Create Post
            </Link>
          )}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:ring-2 hover:ring-primary-light dark:hover:ring-primary-dark transition-all"
          >
            {darkMode ? (
              <SunIcon className="h-6 w-6" />
            ) : (
              <MoonIcon className="h-6 w-6" />
            )}
          </button>

          {user ? (
            <div className="flex items-center space-x-2">
              <span className="text-text-light dark:text-text-dark">
                Welcome, {user.username}!
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-secondary-light text-white rounded-md hover:bg-secondary-dark transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to={"/login"}
                className="px-4 py-2 text-primary-light dark:text-primary-dark border border-primary-light dark:border-primary-dark rounded-md hover:bg-primary-light hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                to={"/register"}
                className="px-4 py-2 bg-primary-light text-white rounded-md hover:bg-primary-dark transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
