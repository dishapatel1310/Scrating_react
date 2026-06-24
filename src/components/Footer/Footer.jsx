import "./Footer.css";

import logo from "../../assets/images/logo-light-full.png";

function Footer() {
  return (
    <section className="footer-banner ">
      <div className="container">
        <div className="banner-container">
        <div className="banner-content">
          <h1>Get started with Elstar</h1>

          <p>
            Elstar is a professional template to build professional
            applications.
          </p>

          <p>
            Kickstart any project, save thousands of hours, and level up as a
            developer.
          </p>
        </div>

        <div className="banner-buttons">
          <button className="demo-btn">Preview Demo</button>
          <button className="buy-btn">Buy now</button>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <div className="logo-section">
          <img src={logo} alt="Elstar Logo" className="logo" />
        </div>

        <p>Copyright © 2026 Theme_Nate. All rights reserved.</p>
      </div>
      </div>
    </section>
  );
}

export default Footer;
