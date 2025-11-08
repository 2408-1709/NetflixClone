import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BannerSlider } from "./BannerSlider";
import { Collection } from "./collection";

function NavbarNf() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home"); // Default Home tab

  const handleClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false); // Close mobile overlay on click
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <>
            <BannerSlider />
            <Collection />
          </>
        );
      case "video":
        return <Collection type="movies" />;
      case "tv":
        return <Collection type="tv" />;
      case "trending":
        return <Collection type="trending" />;
      case "watchlist":
        return <div style={{ color: "white", padding: "10px" }}>Watchlist is empty</div>;
      default:
        return (
          <>
            <BannerSlider />
            <Collection />
          </>
        );
    }
  };

  return (
    <>
      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"
        integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />

      <div className="AllCompo">
        {/* Sidebar */}
        <div className="nav-movie">
          <div className="Icons-bar">
            <Link to="/" onClick={() => handleClick("home")}><i className="fa-solid fa-house"></i></Link>
            <Link to="/" onClick={() => handleClick("video")}><i className="fa-solid fa-video"></i></Link>
            <Link to="/" onClick={() => handleClick("tv")}><i className="fa-solid fa-tv"></i></Link>
            <Link to="/" onClick={() => handleClick("trending")}><i className="fa-solid fa-chart-line"></i></Link>
            <Link to="/" onClick={() => handleClick("watchlist")}><i className="fa-solid fa-plus"></i></Link>
            <Link to="/" onClick={() => {
              const tabs = ["home", "video", "tv", "trending"];
              handleClick(tabs[Math.floor(Math.random() * tabs.length)]);
            }}><i className="fa-solid fa-shuffle"></i></Link>
            <Link to="/" onClick={() => handleClick("search")}><i className="fa-solid fa-magnifying-glass"></i></Link>
          </div>
        </div>

        {/* Hamburger for mobile */}
        <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <i className={mobileMenuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
        </button>

        {/* Mobile overlay */}
        <div className={`mobile-overlay ${mobileMenuOpen ? "open" : ""}`}>
          <button className="overlay-close" onClick={() => setMobileMenuOpen(false)}>
            <i className="fa-solid fa-xmark" />
          </button>
          <div className="overlay-content">
            <div className="overlay-icons">
              <Link to="/" onClick={() => handleClick("home")}><i className="fa-solid fa-house"></i></Link>
              <Link to="/" onClick={() => handleClick("video")}><i className="fa-solid fa-video"></i></Link>
              <Link to="/" onClick={() => handleClick("tv")}><i className="fa-solid fa-tv"></i></Link>
              <Link to="/" onClick={() => handleClick("trending")}><i className="fa-solid fa-chart-line"></i></Link>
              <Link to="/" onClick={() => handleClick("watchlist")}><i className="fa-solid fa-plus"></i></Link>
              <Link to="/" onClick={() => {
                const tabs = ["home", "video", "tv", "trending"];
                handleClick(tabs[Math.floor(Math.random() * tabs.length)]);
              }}><i className="fa-solid fa-shuffle"></i></Link>
              <Link to="/" onClick={() => handleClick("search")}><i className="fa-solid fa-magnifying-glass"></i></Link>
            </div>

            {/* Original buttons preserved */}
            <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
              <Link className="linkTesst" to="/">Play</Link>
              <Link className="linkTesst2" to="/">Watch Later</Link>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="Composss" style={{ width: "100%", overflowY: "auto" }}>
          {renderContent()}
        </div>
      </div>
    </>
  );
}

export { NavbarNf };
