import React, { useEffect, useState } from "react";
import axios from "axios";
import Modal from "react-modal";

// Accessibility
Modal.setAppElement("#root");

function BannerSlider() {
  const [trending, setTrending] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [videoKey, setVideoKey] = useState("");

  // Fetch trending movie
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await axios.get(
  `https://api.themoviedb.org/3/trending/movie/week?api_key=b8c685b5857c31a593ee9ea51da16852`
);

        setTrending(response.data.results[0]);
      } catch (error) {
        console.error("Error fetching trending movie:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  // Play button handler
  const handlePlay = async () => {
    if (!trending) return;

    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${trending.id}/videos?api_key=b8c685b5857c31a593ee9ea51da16852`
      );

      // Find YouTube trailer
      const trailer = res.data.results.find(
        (vid) => vid.site === "YouTube" && vid.type === "Trailer"
      );

      if (trailer) {
        setVideoKey(trailer.key);
        setModalIsOpen(true);
      } else {
        // Fallback: Open YouTube search if trailer not found
        window.open(
          `https://www.youtube.com/results?search_query=${trending.title}+trailer`,
          "_blank"
        );
      }
    } catch (error) {
      console.error("Error fetching trailer:", error);
      alert("Trailer not available!");
    }
  };

  if (loading) return <div style={{ color: "white" }}>Loading...</div>;
  if (!trending) return <div style={{ color: "white" }}>No trending movie found</div>;

  return (
    <div className="BannerFles" style={{ position: "relative" }}>
      {/* Banner Image */}
      <div className="Heist">
        {trending.backdrop_path ? (
          <img
            src={`https://image.tmdb.org/t/p/original${trending.backdrop_path}`}
            alt={trending.title}
            style={{ width: "100%", borderRadius: "10px", filter: "blur(1px)", opacity: 0.8, objectFit: "cover" }}
          />
        ) : (
          <div style={{ color: "white" }}>Image not available</div>
        )}
      </div>

      {/* Banner Overlay Content */}
      <div className="BannerContent" style={{ position: "absolute", bottom: "30px", left: "30px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Rating & Streams */}
        <div className="RatingStreams" style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <div className="IMDB">
            <span style={{ background: "yellow", padding: "2px 6px", borderRadius: "4px", fontWeight: "bold" }}>IMDB</span>
            <span style={{ color: "white", fontWeight: "bold", marginLeft: "6px" }}>{trending.vote_average}/10</span>
          </div>
          <div className="Streams">
            <span style={{ color: "red", fontWeight: "bold", marginRight: "4px" }}>{Math.floor(Math.random() * 10)}B+</span>
            <span style={{ color: "white" }}>Streams</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="btns1" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button className="linkTesst" onClick={handlePlay} style={{ border: "none", borderRadius: "25px", padding: "9px 30px", fontSize: "16px", fontWeight: "bold", cursor: "pointer", background: "#e50914", color: "#fff", transition: "0.2s" }}>
            Play
          </button>
          <button className="linkTesst2" style={{ border: "none", borderRadius: "25px", padding: "9px 30px", fontSize: "16px", fontWeight: "bold", cursor: "pointer", background: "#fff", color: "#000", transition: "0.2s" }}>
            Watch Later
          </button>
        </div>
      </div>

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

export { BannerSlider };
