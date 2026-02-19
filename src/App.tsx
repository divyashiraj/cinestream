import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import MyListPage from "./pages/MyListPage";
import { User } from "./types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("cinestream_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem("cinestream_user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("cinestream_user");
  };

  if (loading) return null;

  return (
    <Router>
      <div className="min-h-screen bg-surface text-white">
        <Navbar user={user} onLogout={handleLogout} />
        
        <Routes>
          <Route 
            path="/" 
            element={user ? <HomePage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/login" 
            element={user ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} />} 
          />
          <Route 
            path="/register" 
            element={user ? <Navigate to="/" /> : <RegisterPage />} 
          />
          <Route path="/movie/:id" element={<MovieDetailsPage user={user} />} />
          <Route path="/mylist" element={<MyListPage user={user} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        {/* Footer */}
        <footer className="mt-20 py-12 px-4 md:px-12 border-t border-white/10 text-gray-500 text-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <h4 className="text-white font-bold">CineStream</h4>
              <p>The ultimate streaming experience.</p>
            </div>
            <div className="space-y-2 flex flex-col">
              <a href="#" className="hover:underline">Audio Description</a>
              <a href="#" className="hover:underline">Help Center</a>
              <a href="#" className="hover:underline">Gift Cards</a>
            </div>
            <div className="space-y-2 flex flex-col">
              <a href="#" className="hover:underline">Investor Relations</a>
              <a href="#" className="hover:underline">Jobs</a>
              <a href="#" className="hover:underline">Terms of Use</a>
            </div>
            <div className="space-y-2 flex flex-col">
              <a href="#" className="hover:underline">Privacy</a>
              <a href="#" className="hover:underline">Legal Notices</a>
              <a href="#" className="hover:underline">Cookie Preferences</a>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <p>© 2026 CineStream, Inc.</p>
            <div className="flex gap-4">
              {/* Social icons would go here */}
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
