import React, { useState } from "react";
import "./index.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState({
    name: "",
    comment: "",
    rating: ""
  });

  const addmovie = () => {
    setMovies([...movies, { ...movie, rating: Number(movie.rating) }]);
    setMovie({ name: "", comment: "", rating: "" });
  };

  const removeMovie = (index) => {
    const updatedMovies = movies.filter((_, i) => i !== index);
    setMovies(updatedMovies);
  };

  return (
    <div id="root">
      <h1>آل سامح للانتاج الفني</h1>

      <input
        type="text"
        placeholder="Movie Name"
        value={movie.name}
        onChange={(e) => setMovie({ ...movie, name: e.target.value })}
      />

      <textarea
        placeholder="Movie Comments"
        value={movie.comment}
        onChange={(e) => setMovie({ ...movie, comment: e.target.value })}
      />

      <input
        type="number"
        placeholder="Rating"
        value={movie.rating}
        onChange={(e) => setMovie({ ...movie, rating: e.target.value })}
      />

      <button onClick={addmovie}>Add Movie</button>

      <hr />
      <ul>
        {movies.map((m, i) => (
          <li key={i} className="card">
            <b>{m.name}</b> — {"⭐".repeat(m.rating || 0)}
            <p>{m.comment}</p>
            <button onClick={() => removeMovie(i)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
