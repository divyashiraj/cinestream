import { Movie } from "./types";

export const MOVIES: Movie[] = [
  {
    id: "1",
    title: "Interstellar",
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    rating: 8.7,
    year: 2014,
    duration: "2h 49m",
    genre: ["Sci-Fi", "Drama", "Adventure"],
    posterUrl: "https://picsum.photos/seed/interstellar/400/600",
    backdropUrl: "https://picsum.photos/seed/interstellar-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E"
  },
  {
    id: "2",
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    rating: 9.0,
    year: 2008,
    duration: "2h 32m",
    genre: ["Action", "Crime", "Drama"],
    posterUrl: "https://picsum.photos/seed/darkknight/400/600",
    backdropUrl: "https://picsum.photos/seed/darkknight-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
  },
  {
    id: "3",
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    rating: 8.8,
    year: 2010,
    duration: "2h 28m",
    genre: ["Action", "Sci-Fi", "Adventure"],
    posterUrl: "https://picsum.photos/seed/inception/400/600",
    backdropUrl: "https://picsum.photos/seed/inception-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0"
  },
  {
    id: "4",
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    rating: 8.9,
    year: 2024,
    duration: "2h 46m",
    genre: ["Action", "Adventure", "Sci-Fi"],
    posterUrl: "https://picsum.photos/seed/dune2/400/600",
    backdropUrl: "https://picsum.photos/seed/dune2-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/Way9Dexny3w"
  },
  {
    id: "5",
    title: "The Matrix",
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    rating: 8.7,
    year: 1999,
    duration: "2h 16m",
    genre: ["Action", "Sci-Fi"],
    posterUrl: "https://picsum.photos/seed/matrix/400/600",
    backdropUrl: "https://picsum.photos/seed/matrix-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8"
  },
  {
    id: "6",
    title: "Blade Runner 2049",
    description: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
    rating: 8.0,
    year: 2017,
    duration: "2h 44m",
    genre: ["Sci-Fi", "Drama", "Mystery"],
    posterUrl: "https://picsum.photos/seed/bladerunner/400/600",
    backdropUrl: "https://picsum.photos/seed/bladerunner-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/gCcx85zbxz4"
  },
  {
    id: "7",
    title: "The Grand Budapest Hotel",
    description: "A writer encounters the owner of a declining high-class hotel, who tells him of his early years working as a lobby boy in the hotel's glorious years under an exceptional concierge.",
    rating: 8.1,
    year: 2014,
    duration: "1h 39m",
    genre: ["Comedy", "Drama", "Adventure"],
    posterUrl: "https://picsum.photos/seed/budapest/400/600",
    backdropUrl: "https://picsum.photos/seed/budapest-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/1Fg5iWmQjwk"
  },
  {
    id: "8",
    title: "Parasite",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    rating: 8.5,
    year: 2019,
    duration: "2h 12m",
    genre: ["Drama", "Thriller", "Comedy"],
    posterUrl: "https://picsum.photos/seed/parasite/400/600",
    backdropUrl: "https://picsum.photos/seed/parasite-bg/1920/1080",
    trailerUrl: "https://www.youtube.com/embed/5xH0HfJH66M"
  }
];

export const CATEGORIES = [
  { title: "Trending Now", movies: MOVIES.slice(0, 4) },
  { title: "Top Rated", movies: MOVIES.slice(4, 8) },
  { title: "Action Blockbusters", movies: MOVIES.filter(m => m.genre.includes("Action")) },
  { title: "Sci-Fi Favorites", movies: MOVIES.filter(m => m.genre.includes("Sci-Fi")) },
  { title: "Comedy & Drama", movies: MOVIES.filter(m => m.genre.includes("Comedy") || m.genre.includes("Drama")) }
];
