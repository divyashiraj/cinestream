import React from "react";
import { Play, Info, Plus } from "lucide-react";
import { Movie } from "../types";
import { useNavigate } from "react-router-dom";

interface HeroProps {
  movie: Movie;
}

export default function Hero({ movie }: HeroProps) {
  const navigate = useNavigate();

  return (
    <div className="relative h-[60vh] md:h-[85vh] w-full">
      {/* Backdrop */}
      <div className="absolute inset-0">
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="absolute bottom-[15%] left-4 md:left-12 max-w-2xl space-y-4 md:space-y-6">
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight drop-shadow-2xl">
          {movie.title}
        </h1>
        
        <div className="flex items-center gap-4 text-sm md:text-lg font-medium">
          <span className="text-green-500">{movie.rating * 10}% Match</span>
          <span>{movie.year}</span>
          <span className="border border-gray-400 px-2 rounded text-xs">HD</span>
          <span className="text-gray-300">{movie.duration}</span>
        </div>

        <p className="text-sm md:text-lg text-gray-200 line-clamp-3 md:line-clamp-4 drop-shadow-lg max-w-xl">
          {movie.description}
        </p>

        <div className="flex items-center gap-3 pt-2">
          <button 
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded font-bold hover:bg-white/90 transition-colors"
          >
            <Play className="w-5 h-5 fill-current" />
            Play
          </button>
          <button 
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="flex items-center gap-2 bg-gray-500/50 text-white px-6 md:px-8 py-2 md:py-3 rounded font-bold hover:bg-gray-500/70 transition-colors backdrop-blur-md"
          >
            <Info className="w-5 h-5" />
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}
