import React, { useEffect, useState } from "react";
import axios from "axios";
import Modal from "react-modal";

Modal.setAppElement("#root");

function Collection() {
  const [movies, setMovies] = useState([]);
  const [moreMovies, setMoreMovies] = useState([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [videoKey, setVideoKey] = useState("");

  // Fetch trending movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get(
          "https://api.themoviedb.org/3/trending/movie/week?api_key=b8c685b5857c31a593ee9ea51da16852"
        );
        setMovies(res.data.results.slice(0, 7)); // first row
        setMoreMovies(res.data.results.slice(7, 14)); // second row
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, []);

  const handlePlay = async (movieId, title) => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=b8c685b5857c31a593ee9ea51da16852`
      );
      const trailer = res.data.results.find(
        (vid) => vid.site === "YouTube" && vid.type === "Trailer"
      );

      if (trailer) {
        setVideoKey(trailer.key);
        setModalIsOpen(true);
      } else {
        window.open(`https://www.youtube.com/results?search_query=${title}+trailer`, "_blank");
      }
    } catch (error) {
      console.error("Error fetching trailer:", error);
      alert("Trailer not available!");
    }
  };

  // Function to render a horizontal row
  const renderRow = (movieList) => (
    <div style={{ display: "flex", gap: "10px", overflowX: "auto", padding: "10px" }}>
      {movieList.map((movie) => (
        <div key={movie.id} className="collection-images" style={{ position: "relative", flex: "0 0 auto" }}>
          <img
            src={movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : ""}
            alt={movie.title}
            style={{ width: "173px", height: "260px", borderRadius: "8px", objectFit: "cover", cursor: "pointer" }}
          />
          <button
            onClick={() => handlePlay(movie.id, movie.title)}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "rgba(0,0,0,0.6)",
              border: "none",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              color: "#fff",
              fontSize: "20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ▶
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      {/* First row */}
      {renderRow(movies)}
      {/* Divider line */}
      <div style={{ width: "100%", height: "1px", backgroundColor: "#333", margin: "10px 0" }}></div>
      {/* Second row */}
      {renderRow(moreMovies)}

      {/* Trailer Modal */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        contentLabel="Trailer Modal"
        style={{
          content: {
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            marginRight: "-50%",
            transform: "translate(-50%, -50%)",
            background: "#000",
            border: "none",
            padding: "0",
            width: "80%",
            maxWidth: "900px",
            height: "auto",
          },
          overlay: { backgroundColor: "rgba(0,0,0,0.8)", zIndex: 1000 },
        }}
      >
        {videoKey && (
          <iframe
            width="100%"
            height="500px"
            src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
            title="Trailer"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        )}
      </Modal>
    </div>
  );
}

export { Collection };
