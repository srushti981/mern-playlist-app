import { useEffect, useState } from "react";

function App() {
  const [playlists, setPlaylists] = useState([]);

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("");

  const fetchPlaylists = () => {
    fetch("http://localhost:5000/api/playlists")
      .then((res) => res.json())
      .then((data) => setPlaylists(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/playlists", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          artist,
          genre,
        }),
      });

      await res.json();

      setTitle("");
      setArtist("");
      setGenre("");

      fetchPlaylists();
    } catch (err) {
      console.error(err);
    }
  };

  const deletePlaylist = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/playlists/${id}`, {
        method: "DELETE",
      });

      fetchPlaylists();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎵 Playlist App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Add Playlist</button>
      </form>

      <hr />

      {playlists.map((playlist) => (
        <div key={playlist._id}>
          <h3>{playlist.title}</h3>
          <p>{playlist.artist}</p>
          <p>{playlist.genre}</p>

          <button
            onClick={() => deletePlaylist(playlist._id)}
          >
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;