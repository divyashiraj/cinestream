import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Trash2, Play } from "lucide-react";
import { User, WatchlistItem } from "../types";

interface MyListPageProps {
  user: User | null;
}

export default function MyListPage({ user }: MyListPageProps) {
  const [list, setList] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchList();
    }
  }, [user]);

  const fetchList = async () => {
    if (!user) return;
    const res = await fetch(`/api/watchlist/${user.id}`);
    const data = await res.json();
    setList(data);
    setLoading(false);
  };

  const removeFromList = async (movieId: string) => {
    if (!user) return;
    await fetch(`/api/watchlist/${user.id}/${movieId}`, { method: "DELETE" });
    setList(list.filter(item => item.movie_id !== movieId));
  };

  if (!user) {
    return (
      <div className="pt-32 px-4 md:px-12 text-center space-y-4">
        <h1 className="text-3xl font-bold">My List</h1>
        <p className="text-gray-400">Please sign in to view your watchlist.</p>
        <Link to="/login" className="inline-block bg-brand px-6 py-2 rounded font-bold">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 px-4 md:px-12 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">My List</h1>
      
      {loading ? (
        <div className="text-center py-20">Loading your list...</div>
      ) : list.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <p className="text-gray-400 text-xl">Your list is empty.</p>
          <Link to="/" className="inline-block text-brand hover:underline">Browse movies to add</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {list.map((item) => (
            <div key={item.id} className="group relative aspect-[2/3] rounded-md overflow-hidden bg-surface-light">
              <img
                src={item.movie_poster}
                alt={item.movie_title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                <Link 
                  to={`/movie/${item.movie_id}`}
                  className="bg-white text-black p-3 rounded-full hover:bg-white/90 transition-colors"
                >
                  <Play className="w-6 h-6 fill-current" />
                </Link>
                <button
                  onClick={() => removeFromList(item.movie_id)}
                  className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
                <span className="text-xs font-bold px-2 text-center">{item.movie_title}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
