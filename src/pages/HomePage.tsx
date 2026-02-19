import React from "react";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import { CATEGORIES, MOVIES } from "../constants";

export default function HomePage() {
  const featuredMovie = MOVIES[0];

  return (
    <div className="pb-20">
      <Hero movie={featuredMovie} />
      
      <div className="-mt-20 md:-mt-32 relative z-20 space-y-8">
        {CATEGORIES.map((category) => (
          <MovieRow 
            key={category.title} 
            title={category.title} 
            movies={category.movies} 
          />
        ))}
      </div>
    </div>
  );
}
