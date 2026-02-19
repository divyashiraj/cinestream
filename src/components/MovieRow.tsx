import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";
import { Movie } from "../types";

interface MovieRowProps {
  title: string;
  movies: Movie[];
  key?: string | number;
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-2 md:space-y-4 px-4 md:px-12 py-4 group">
      <h2 className="text-lg md:text-2xl font-semibold text-gray-200 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-2">
        {title}
        <span className="text-xs text-brand opacity-0 group-hover:opacity-100 transition-opacity">Explore All ›</span>
      </h2>
      
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-0 z-20 bg-black/40 hover:bg-black/60 px-2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        
        <div
          ref={rowRef}
          className="flex gap-2 md:gap-4 overflow-x-auto no-scrollbar pb-4"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-0 z-20 bg-black/40 hover:bg-black/60 px-2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
