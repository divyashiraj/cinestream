export interface Movie {
  id: string;
  title: string;
  description: string;
  rating: number;
  year: number;
  duration: string;
  genre: string[];
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
}

export interface User {
  id: number;
  username: string;
}

export interface WatchlistItem {
  id: number;
  user_id: number;
  movie_id: string;
  movie_title: string;
  movie_poster: string;
}
