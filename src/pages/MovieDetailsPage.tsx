import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Play, Plus, Check, Star, Clock, Calendar, ChevronLeft } from "lucide-react";
import { MOVIES } from "../constants";
import { User, Movie } from "../types";
import { motion } from "motion/react";

interface MovieDetailsPageProps {
  user: User | null;
}

export default function MovieDetailsPage({ user }: MovieDetailsPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isInList, setIsInList] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const foundMovie = MOVIES.find((m) => m.id === id);
    if (foundMovie) {
      setMovie(foundMovie);
      if (user) {
        checkWatchlist(foundMovie.id);
      }
    }
  }, [id, user]);

  const checkWatchlist = async (movieId: string) => {
    if (!user) return;
    const res = await fetch(`/api/watchlist/${user.id}`);
    const list = await res.json();
    setIsInList(list.some((item: any) => item.movie_id === movieId));
  };

  const toggleWatchlist = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!movie) return;

    setLoading(true);
    if (isInList) {
      await fetch(`/api/watchlist/${user.id}/${movie.id}`, { method: "DELETE" });
      setIsInList(false);
    } else {
      await fetch("/api/watchlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          movieId: movie.id,
          movieTitle: movie.title,
          moviePoster: movie.posterUrl,
        }),
      });
      setIsInList(true);
    }
    setLoading(false);
  };

  if (!movie) return <div className="pt-32 text-center">Movie not found</div>;

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full">
        <div className="absolute inset-0">
          <img
            src={movie.backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        </div>

        <button
          onClick={() => navigate(-1)}
          className="absolute top-24 left-4 md:left-12 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors z-30"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="absolute bottom-0 left-0 w-full p-4 md:p-12 space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold"
          >
            {movie.title}
          </motion.h1>
          
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base">
            <div className="flex items-center gap-1 text-yellow-500 font-bold">
              <Star className="w-5 h-5 fill-current" />
              {movie.rating}
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Calendar className="w-4 h-4" />
              {movie.year}
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Clock className="w-4 h-4" />
              {movie.duration}
            </div>
            <div className="flex gap-2">
              {movie.genre.map(g => (
                <span key={g} className="bg-white/10 px-3 py-1 rounded-full text-xs">{g}</span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-brand text-white px-8 py-3 rounded font-bold hover:bg-brand/90 transition-colors shadow-lg shadow-brand/20">
              <Play className="w-5 h-5 fill-current" />
              Watch Now
            </button>
            <button
              onClick={toggleWatchlist}
              disabled={loading}
              className="flex items-center gap-2 bg-white/10 text-white px-8 py-3 rounded font-bold hover:bg-white/20 transition-colors backdrop-blur-md"
            >
              {isInList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              {isInList ? "In My List" : "Add to My List"}
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4 md:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Storyline</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              {movie.description}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Trailer</h2>
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10">
              <iframe
                src={movie.trailerUrl}
                title="Movie Trailer"
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-surface-light p-6 rounded-xl border border-white/5">
            <h3 className="text-xl font-bold mb-4">Movie Info</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Release Date</span>
                <span>{movie.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Duration</span>
                <span>{movie.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rating</span>
                <span className="text-yellow-500 font-bold">{movie.rating} / 10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Quality</span>
                <span className="border border-brand text-brand px-1 rounded text-[10px]">4K ULTRA HD</span>
              </div>
            </div>
          </section>
          
          <section>
            <h3 className="text-xl font-bold mb-4">Cast & Crew</h3>
            <div className="flex flex-wrap gap-2">
              {["Christopher Nolan", "Hans Zimmer", "Matthew McConaughey", "Anne Hathaway"].map(name => (
                <span key={name} className="text-xs text-gray-400 hover:text-white cursor-pointer transition-colors underline underline-offset-4 decoration-white/20">
                  {name}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
