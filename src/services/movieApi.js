import axios from "axios";

const OMDB_KEY = import.meta.env.VITE_OMDB_API_KEY;

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

// Curated mock movie data per genre for instant fallback
const MOCK_MOVIES = {
  Action: [
    { imdbID: "tt10872600", Title: "Spider-Man: No Way Home", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg" },
    { imdbID: "tt1877830", Title: "The Batman", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BMDdmMTBiNTYtMDIzNi00NGVlLWIzMDYtZTk3MTQ3NGQxZGEwXkEyXkFqcGdeQXVyMzMwOTU5MDk@._V1_SX300.jpg" },
    { imdbID: "tt3480822", Title: "Black Adam", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5Bod9lWjQzOTAtZjM2ZC00MmY4LWFkNmItMWJkMWI1YmM1ZjdhXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt9376612", Title: "Shang-Chi", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BNTliYjlkNDQtMjFlMS00NjgwLWFmNWMtNmQ3NTRhMjdlNjYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
  ],
  Drama: [
    { imdbID: "tt11813216", Title: "The Fabelmans", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BODQxODMzOWQtNGQ0Yi00OWViLWE5ZTYtY2YwMTUwZTQ0MzZhXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt6710474", Title: "Everything Everywhere All at Once", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BYTdiOTIyZTQtNmQ1OS00NjZlLWIyMTgtYzk5Y2M3ZDVmMDk1XkEyXkFqcGdeQXVyMTAzMDg4NzU0._V1_SX300.jpg" },
    { imdbID: "tt1745960", Title: "Top Gun: Maverick", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BOWQwMzYzNzItZWQ1YS00Nzc5LThiYTYtZWFhMmVjZGMzMGE1XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt1375666", Title: "Inception", Year: "2010", Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg" },
  ],
  Romance: [
    { imdbID: "tt11286314", Title: "Ticket to Paradise", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BYjU3OWViMjItNmMwNy00NzY0LTg4MDgtNmZhMThhNmM3NDU2XkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_SX300.jpg" },
    { imdbID: "tt0816692", Title: "Interstellar", Year: "2014", Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { imdbID: "tt0468569", Title: "The Dark Knight", Year: "2008", Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg" },
    { imdbID: "tt0133093", Title: "The Matrix", Year: "1999", Poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVlLTM5YTUtZmY4ZmU0MzA4NTVhXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg" },
  ],
  Thriller: [
    { imdbID: "tt6264654", Title: "Smile", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BZjgwZDIwNjAtYzgwMC00Mzk5LWI3NTEtOTJiN2Y0ZjFkODk0XkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_SX300.jpg" },
    { imdbID: "tt3228774", Title: "Cruella", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BYWQ2NzQ1NjktMzNkNS00MGY1LTgwMmMtYTM3OWNmODE2YzMwXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt7126948", Title: "The Gray Man", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BOWY4MmFiY2QtMDc3YS00NTk5LThjZWQtMWEyNDI3ZmQxYWRiXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg" },
    { imdbID: "tt1375706", Title: "Knives Out", Year: "2019", Poster: "https://m.media-amazon.com/images/M/MV5BMGUwZjliMTAtNzAxZi00MWNiLWE2NzgtZGUxMGEzYWFiZWZiXkEyXkFqcGdeQXVyNjU1NzU3MzE@._V1_SX300.jpg" },
  ],
  Horror: [
    { imdbID: "tt10954600", Title: "Megan", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BNTMxNmI3ZGQtYzgwNy00ZTEzLWEwNGQtODE3NzAzNDY1N2QyXkEyXkFqcGdeQXVyMjkwOTAyMDU@._V1_SX300.jpg" },
    { imdbID: "tt9347730", Title: "Barbarian", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BNWM1NmYyNjMtNTgzMS00NDU3LThhZjYtZjkxNzdmZjdjOTAyXkEyXkFqcGdeQXVyMTM1MTE1NDMx._V1_SX300.jpg" },
    { imdbID: "tt2119532", Title: "Malignant", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BMDRiZTFhNmEtZGVlMC00MDI0LWJhYWYtZTgxNTQ3MGViOWFjXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_SX300.jpg" },
    { imdbID: "tt7784604", Title: "The Invitation", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BYTFmM2JiMTYtOGUwYy00NDUwLWI5NjctZGQ0MzZlMmJjZGY3XkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_SX300.jpg" },
  ],
  Fantasy: [
    { imdbID: "tt10155932", Title: "Doctor Strange in the Multiverse of Madness", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BNWM0ZjJlYjMtYzY1ZC00NWFhLTg0YjktYTllYWFjZDU2NWViXkEyXkFqcGdeQXVyMTM1MTE1NDMx._V1_SX300.jpg" },
    { imdbID: "tt1745944", Title: "Thor: Love and Thunder", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BZGRmOGU1MTEtNDM5NS00ZDc3LTk2ZTEtZjFiNTRlMTY0ZDlhXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt9114286", Title: "Black Panther: Wakanda Forever", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BNTM4NjIxNmEtYWE5NS00NDczLTkyNWQtYThhNmQyZGQzMjM0XkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg" },
    { imdbID: "tt6320628", Title: "Eternals", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BMTExZmVjY2ItYmFkNy00ZmY0LWE0ZTQtMTg4MDk0MDM2OTgwXkEyXkFqcGdeQXVyODIyOTEyMzY@._V1_SX300.jpg" },
  ],
  Music: [
    { imdbID: "tt6718170", Title: "Elvis", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BNzk1ODgxNzYtZDg2My00MTg1LWE3YjAtNjQwM2JlNzJhNTMyXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_SX300.jpg" },
    { imdbID: "tt8332922", Title: "A Star Is Born", Year: "2018", Poster: "https://m.media-amazon.com/images/M/MV5BNmE5ZmE3OGItNTdlMy00NDVmLWIyMjYtYTBiNTgxM2MyNDMzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { imdbID: "tt2380307", Title: "Coco", Year: "2017", Poster: "https://m.media-amazon.com/images/M/MV5BYjQ5NjM0Y2YtNjZkNC00ZDhkLWJjMWItN2QyNzFkMDE3ZjAxXkEyXkFqcGdeQXVyODIyOTEyMzY@._V1_SX300.jpg" },
    { imdbID: "tt7131622", Title: "Bohemian Rhapsody", Year: "2018", Poster: "https://m.media-amazon.com/images/M/MV5BMjE5MDQ4NjktZmI5Ny00MjI3LWFhNTAtMTRkMDA5YTk0ZmI2XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
  ],
  Fiction: [
    { imdbID: "tt1160419", Title: "Dune", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BN2FjNmEyNWMtYzM0ZS00NjIyLTg2YzYtYTU2NjE3MTFiMGVkXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt1877830", Title: "Avatar: The Way of Water", Year: "2022", Poster: "https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_SX300.jpg" },
    { imdbID: "tt6763664", Title: "Don't Look Up", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BYTQ1NWU0OTYtMTU2Mi00ZWQzLWEyMTMtZGQ2NTg5OWQyNjNhXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt9032400", Title: "Eternals", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BMTExZmVjY2ItYmFkNy00ZmY0LWE0ZTQtMTg4MDk0MDM2OTgwXkEyXkFqcGdeQXVyODIyOTEyMzY@._V1_SX300.jpg" },
  ],
  Western: [
    { imdbID: "tt3397892", Title: "The Harder They Fall", Year: "2021", Poster: "https://m.media-amazon.com/images/M/MV5BMjM4M2E3MDQtNzQ5My00YTI4LTg3ZTItNDBlYzYwZGUxNDBmXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { imdbID: "tt2313197", Title: "Django Unchained", Year: "2012", Poster: "https://m.media-amazon.com/images/M/MV5BMjIyNTQ5NjQ1OV5BMl5BanBnXkFtZTcwODg1MDU4OA@@._V1_SX300.jpg" },
    { imdbID: "tt3460252", Title: "The Hateful Eight", Year: "2015", Poster: "https://m.media-amazon.com/images/M/MV5BMjU0NDQ1OTczMV5BMl5BanBnXkFtZTgwOTM2MTEyNzE@._V1_SX300.jpg" },
    { imdbID: "tt0060196", Title: "The Good, the Bad and the Ugly", Year: "1966", Poster: "https://m.media-amazon.com/images/M/MV5BOTQ5NDI3MTX8MXxBMzEwMjJ8MTEwMDUwNjExNDE@._V1_SX300.jpg" },
  ],
};

// Detailed mock data for the modal
const MOCK_DETAILS = {
  tt10872600: {
    Title: "Spider-Man: No Way Home",
    Year: "2021",
    Genre: "Action, Adventure, Fantasy",
    imdbRating: "8.2",
    Runtime: "148 min",
    Plot: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    Actors: "Tom Holland, Zendaya, Benedict Cumberbatch, Jacob Batalon",
    Poster: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg",
    Director: "Jon Watts",
  },
};

export const searchMoviesByGenre = async (genre) => {
  if (!OMDB_KEY || OMDB_KEY === "your_omdb_api_key_here") {
    return MOCK_MOVIES[genre] || MOCK_MOVIES.Action;
  }
  try {
    const res = await movieClient.get(
      `/?s=${encodeURIComponent(genre)}&type=movie&apikey=${OMDB_KEY}`
    );
    const movies = res.data.Search || [];
    return movies.length > 0 ? movies : MOCK_MOVIES[genre] || [];
  } catch (err) {
    console.warn("Movie API failed, using mock:", err.message);
    return MOCK_MOVIES[genre] || MOCK_MOVIES.Action;
  }
};

export const fetchMovieDetails = async (imdbID) => {
  if (!OMDB_KEY || OMDB_KEY === "your_omdb_api_key_here") {
    return (
      MOCK_DETAILS[imdbID] || {
        Title: "Movie Details",
        Year: "2022",
        Genre: "Action",
        imdbRating: "7.5",
        Runtime: "120 min",
        Plot: "An exciting story full of action and adventure that keeps you on the edge of your seat from beginning to end.",
        Actors: "Lead Actor, Supporting Actor, Guest Star",
        Director: "Famous Director",
        Poster: "https://via.placeholder.com/300x450?text=Poster",
      }
    );
  }
  try {
    const res = await movieClient.get(
      `/?i=${imdbID}&plot=full&apikey=${OMDB_KEY}`
    );
    return res.data;
  } catch (err) {
    console.warn("Movie detail API failed, using mock:", err.message);
    return MOCK_DETAILS[imdbID] || {};
  }
};

export { MOCK_MOVIES };
