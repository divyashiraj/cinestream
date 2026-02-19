import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User as UserType } from "../types";

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      if (data.success) {
        onLogin(data.user);
        navigate("/");
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-50">
        <img
          src="https://picsum.photos/seed/cinema-bg/1920/1080?blur=10"
          className="w-full h-full object-cover"
          alt="background"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
      </div>

      <div className="relative z-10 w-full max-w-md p-8 md:p-12 bg-black/75 rounded-lg border border-white/10 backdrop-blur-sm">
        <h1 className="text-3xl font-bold mb-8">Sign In</h1>
        
        {error && (
          <div className="bg-orange-600 text-white p-3 rounded mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-4 bg-surface-light border border-white/20 rounded focus:border-brand outline-none transition-colors"
              required
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-surface-light border border-white/20 rounded focus:border-brand outline-none transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-brand text-white font-bold rounded hover:bg-brand/90 transition-colors disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 flex items-center justify-between text-sm text-gray-400">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-brand" />
            Remember me
          </label>
          <a href="#" className="hover:underline">Need help?</a>
        </div>

        <div className="mt-12 text-gray-400">
          New to CineStream?{" "}
          <Link to="/register" className="text-white hover:underline font-medium">
            Sign up now
          </Link>
        </div>
      </div>
    </div>
  );
}
