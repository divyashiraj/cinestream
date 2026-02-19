import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Bell, User, LogOut, Menu, X } from "lucide-react";
import { User as UserType } from "../types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface NavbarProps {
  user: UserType | null;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 px-4 md:px-12 py-4 flex items-center justify-between",
        isScrolled ? "bg-surface shadow-xl" : "bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="flex items-center gap-8">
        <Link to="/" className="text-brand text-3xl font-bold tracking-tighter">
          CINESTREAM
        </Link>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/movies" className="hover:text-white transition-colors">Movies</Link>
          <Link to="/new" className="hover:text-white transition-colors">New & Popular</Link>
          <Link to="/mylist" className="hover:text-white transition-colors">My List</Link>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="relative group hidden md:block">
          <Search className="w-5 h-5 cursor-pointer hover:text-gray-400 transition-colors" />
        </div>
        <Bell className="w-5 h-5 cursor-pointer hover:text-gray-400 transition-colors hidden md:block" />
        
        {user ? (
          <div className="flex items-center gap-3 group relative">
            <div className="w-8 h-8 rounded bg-brand flex items-center justify-center text-sm font-bold cursor-pointer">
              {user.username[0].toUpperCase()}
            </div>
            <div className="absolute right-0 top-full mt-2 w-48 bg-surface-light border border-white/10 rounded-md shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="p-3 border-bottom border-white/10 flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="text-sm">{user.username}</span>
              </div>
              <button
                onClick={onLogout}
                className="w-full p-3 text-left text-sm hover:bg-white/5 flex items-center gap-2 text-red-500"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-brand text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-brand/90 transition-colors"
          >
            Sign In
          </Link>
        )}

        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface border-t border-white/10 md:hidden flex flex-col p-4 gap-4 animate-in slide-in-from-top duration-300">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/movies" onClick={() => setIsMobileMenuOpen(false)}>Movies</Link>
          <Link to="/new" onClick={() => setIsMobileMenuOpen(false)}>New & Popular</Link>
          <Link to="/mylist" onClick={() => setIsMobileMenuOpen(false)}>My List</Link>
        </div>
      )}
    </nav>
  );
}
