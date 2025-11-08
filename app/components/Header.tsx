"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "../contexts/ThemeContext";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();
  const profileRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load profile image from localStorage on mount
  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handleEditPhoto = () => {
    setIsEditModalOpen(true);
    setIsProfileOpen(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setProfileImage(result);
        localStorage.setItem("profileImage", result);
      };
      reader.readAsDataURL(file);
      // Reset input agar bisa dipilih lagi
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isProfileOpen]);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setIsEditModalOpen(false);
      }
    };

    if (isEditModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isEditModalOpen]);

  return (
    <header className="sticky top-0 z-50 w-full flex justify-center pt-6 pb-4">
      <nav className={`mx-auto flex items-center gap-4 px-6 py-3 rounded-full backdrop-blur-md transition-all ${
        theme === "dark" 
          ? "bg-gray-900/40 border border-gray-800/30 shadow-lg" 
          : "bg-gray-200/80 border border-gray-300/50 shadow-lg"
      }`}>
        {/* Profile Icon - Clickable */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={toggleProfile}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center overflow-hidden cursor-pointer hover:ring-2 hover:ring-white/50 transition-all relative"
            aria-label="Profile menu"
          >
            {profileImage ? (
              <Image
                src={profileImage}
                alt="Profile"
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className={`absolute top-full mt-2 right-0 w-64 rounded-2xl backdrop-blur-md transition-all shadow-xl z-50 ${
              theme === "dark" 
                ? "bg-gray-900/90 border border-gray-800/50" 
                : "bg-white/95 border border-gray-300/50"
            }`}>
              <div className="p-4">
                {/* Profile Preview */}
                <div className="flex items-center gap-4 pb-4 border-b border-gray-700/50 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center overflow-hidden flex-shrink-0 relative">
                    {profileImage ? (
                      <Image
                        src={profileImage}
                        alt="Profile"
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-sm truncate">Profile</h3>
                    <p className="text-gray-400 text-xs truncate">Klik untuk edit foto</p>
                  </div>
                </div>

                {/* Edit Photo Button */}
                <button
                  onClick={handleEditPhoto}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Edit Foto Profil</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-white hover:text-gray-300 transition-colors"
          >
            Home
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-white hover:text-gray-300 transition-colors"
          >
            About
          </Link>
          <Link
            href="#projects"
            className="text-sm font-medium text-white hover:text-gray-300 transition-colors"
          >
            Projects
          </Link>
          <Link
            href="#blogs"
            className="text-sm font-medium text-white hover:text-gray-300 transition-colors"
          >
            Blogs
          </Link>
          
          {/* Dark Mode Toggle Button (menggantikan Contact) */}
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-full bg-white text-gray-900 hover:bg-gray-100 transition-colors font-medium text-sm"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-full text-white hover:bg-white/10 transition-colors"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          {!isMenuOpen ? (
            <svg
              className="block h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          ) : (
            <svg
              className="block h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`md:hidden absolute top-full mt-2 left-1/2 transform -translate-x-1/2 rounded-2xl backdrop-blur-md transition-all ${
          theme === "dark" 
            ? "bg-gray-900/50 border border-gray-800/30" 
            : "bg-gray-200/95 border border-gray-300/50"
        }`}>
          <div className="px-4 pt-4 pb-3 space-y-2 min-w-[200px]">
            <Link
              href="/"
              className="block px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="#about"
              className="block px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="#projects"
              className="block px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              href="#blogs"
              className="block px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Blogs
            </Link>
            <button
              onClick={() => {
                toggleTheme();
                setIsMenuOpen(false);
              }}
              className="w-full px-4 py-2 rounded-lg bg-white text-gray-900 hover:bg-gray-100 transition-colors font-medium text-sm"
            >
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>
      )}

      {/* Edit Photo Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div
            ref={modalRef}
            className={`w-full max-w-md rounded-2xl backdrop-blur-md shadow-2xl ${
              theme === "dark"
                ? "bg-gray-900/95 border border-gray-800/50"
                : "bg-white/95 border border-gray-300/50"
            }`}
          >
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Edit Foto Profil</h2>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Current Photo Preview */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Foto Profil Saat Ini
                </label>
                <div className="flex items-center gap-4">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gray-700 flex items-center justify-center">
                    {profileImage ? (
                      <Image
                        src={profileImage}
                        alt="Profile"
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="cursor-pointer">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                      <span className="inline-block px-4 py-2 text-sm text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
                        Pilih Foto Baru
                      </span>
                    </label>
                    <p className="text-xs text-gray-400 mt-2">
                      Format: JPG, PNG, atau GIF. Maksimal 5MB
                    </p>
                  </div>
                </div>
              </div>

              {/* Remove Photo Button */}
              {profileImage && (
                <div className="mb-4">
                  <button
                    onClick={() => {
                      setProfileImage(null);
                      localStorage.removeItem("profileImage");
                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                    className="w-full px-4 py-2 text-sm text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    Hapus Foto
                  </button>
                </div>
              )}

              {/* Modal Footer */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  Tutup
                </button>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

