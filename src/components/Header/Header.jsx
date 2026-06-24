import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="topbar ">
      <div className="container">
        <div className="header-container">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="envato">envato</span>
          <span className="market">market</span>
        </div>

        <button className="buy-btn">Buy now</button>
      </div>
      </div>
    </header>
  );
}

export default Header;