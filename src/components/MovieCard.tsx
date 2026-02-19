import React from "react";
import { Link } from "react-router-dom";
import { Star, Play } from "lucide-react";
import { Movie } from "../types";
import { motion } from "motion/react";

interface MovieCardProps {
  movie: Movie;
  key?: string | number;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, zIndex: 10 }}
      className="relative flex-shrink-0 w-[160px] md:w-[240px] aspect-[2/3] rounded-md overflow-hidden cursor-pointer group"
    >
      <Link to={`/movie/${movie.id}`}>
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="bg-brand rounded-full p-2">
              <Play className="w-4 h-4 fill-current" />
            </div>
            <h3 className="font-bold text-sm md:text-base line-clamp-1">{movie.title}</h3>
          </div>
          
          <div className="flex items-center gap-3 text-[10px] md:text-xs text-gray-300">
            <div className="flex items-center gap-1 text-yellow-500 font-bold">
              <Star className="w-3 h-3 fill-current" />
              {movie.rating}
            </div>
            <span>{movie.year}</span>
            <span className="border border-gray-500 px-1 rounded text-[8px]">HD</span>
          </div>
          
          <div className="flex flex-wrap gap-1 mt-2">
            {movie.genre.slice(0, 2).map(g => (
              <span key={g} className="text-[8px] md:text-[10px] text-gray-400">• {g}</span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
