import React, { useState, useEffect } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import Profile from "./Profile"
import axiosInstance from "../utils/axiosInstance"
import { signOutSuccess } from "../redux/slice/userSlice"
import { useDispatch } from "react-redux"
import SearchBar from "./SearchBar"
import { Sun, Moon, Menu, X, Compass } from "lucide-react"
import { useTheme } from "../utils/ThemeContext"
import Modal from "react-modal"
import EditProfileModal from "./EditProfileModal"

const Navbar = ({
  searchQuery,
  setSearchQuery,
  onSearchNote,
  handleClearSearch,
}) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)

  const onLogout = async () => {
    try {
      const response = await axiosInstance.post("/user/signout")
      if (response.data) {
        dispatch(signOutSuccess())
        navigate("/login")
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleSearch = () => {
    if (searchQuery) {
      onSearchNote(searchQuery)
    }
  }

  const onClearSearch = () => {
    handleClearSearch()
    setSearchQuery("")
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-brand-bg-dark/95 backdrop-blur-md border-b border-brand-border dark:border-brand-border-dark py-3.5 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo - Playfair Display typography with Compass logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-1 rounded-md bg-brand-primary/10 dark:bg-brand-primary-dark/15 border border-brand-primary/20 dark:border-brand-primary-dark/20 text-brand-primary dark:text-brand-primary-dark">
            <Compass className="w-4.5 h-4.5 group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <span className="font-serif text-xl tracking-tight font-bold text-slate-800 dark:text-slate-100">
            Travel Tales
          </span>
        </Link>

        {/* Search Bar - hidden on small viewports */}
        <div className="hidden sm:block">
          <SearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            handleSearch={handleSearch}
            onClearSearch={onClearSearch}
          />
        </div>

        {/* Nav Controls */}
        <div className="flex items-center gap-3">
          {/* Active Navigation indicator (minimalist underline text style) */}
          <Link
            to="/"
            className={`hidden md:block text-xs font-semibold uppercase tracking-wider transition-colors duration-150 ${
              location.pathname === "/"
                ? "text-brand-primary dark:text-brand-primary-dark"
                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            }`}
          >
            Journeys
          </Link>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4.5 h-4.5" />
            ) : (
              <Moon className="w-4.5 h-4.5" />
            )}
          </button>

          <div className="hidden sm:block">
            <Profile onLogout={onLogout} onEditProfile={() => setIsEditProfileOpen(true)} />
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden p-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div className="sm:hidden border-t border-brand-border dark:border-brand-border-dark bg-white dark:bg-brand-bg-dark px-6 py-4 space-y-4">
          <div className="block pt-1">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              handleSearch={handleSearch}
              onClearSearch={onClearSearch}
            />
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Journeys
            </Link>
            <Profile onLogout={onLogout} onEditProfile={() => {
              setIsMenuOpen(false);
              setIsEditProfileOpen(true);
            }} />
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      <Modal
        isOpen={isEditProfileOpen}
        onRequestClose={() => setIsEditProfileOpen(false)}
        style={{
          overlay: {
            backgroundColor: "rgba(15, 23, 42, 0.4)",
            backdropFilter: "blur(4px)",
            zIndex: 999,
          },
        }}
        appElement={document.getElementById("root")}
        className="w-[92vw] sm:w-[80vw] md:w-[50vw] lg:w-[35vw] max-h-[85vh] bg-white dark:bg-brand-surface-dark border border-brand-border dark:border-brand-border-dark rounded-2xl mx-auto mt-14 p-6 overflow-y-auto scrollbar z-50 shadow-xl outline-none"
      >
        <EditProfileModal onClose={() => setIsEditProfileOpen(false)} />
      </Modal>
    </nav>
  )
}

export default Navbar
