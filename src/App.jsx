import { useEffect, useMemo, useState } from "react";
import "./app.css";

export default function App() {
  const movies = useMemo(
    () => [
      { title: "Inception", genre: "Fantascienza" },
      { title: "Il Padrino", genre: "Thriller" },
      { title: "Titanic", genre: "Romantico" },
      { title: "Batman", genre: "Azione" },
      { title: "Interstellar", genre: "Fantascienza" },
      { title: "Pulp Fiction", genre: "Thriller" },
    ],
    []
  );

  const [selectedGenre, setSelectedGenre] = useState("");

  const [filteredMovies, setFilteredMovies] = useState(movies);

  const genres = useMemo(() => {
    const set = new Set(movies.map((m) => m.genre));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [movies]);

  useEffect(() => {
    if (!selectedGenre) {
      setFilteredMovies(movies);
      return;
    }
    const next = movies.filter(
      (m) => m.genre.toLowerCase() === selectedGenre.toLowerCase()
    );
    setFilteredMovies(next);
  }, [selectedGenre, movies]);

  return (
    <div className="app">
      <h1>Film</h1>

      <div className="controls">
        <label htmlFor="genre">Filtra per genere:</label>
        <select
          id="genre"
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          <option value="">Tutti i generi</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        {selectedGenre && (
          <button
            className="reset-btn"
            type="button"
            onClick={() => setSelectedGenre("")}
          >
            Reset
          </button>
        )}
      </div>

      <ul className="list">
        {filteredMovies.map((m) => (
          <li key={m.title} className="item">
            <span className="title">{m.title}</span>
            <span className="genre">{m.genre}</span>
          </li>
        ))}
        {filteredMovies.length === 0 && (
          <li className="empty">Nessun film trovato.</li>
        )}
      </ul>
    </div>
  );
}
