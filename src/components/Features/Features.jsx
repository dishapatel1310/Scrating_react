import React from "react";
import "./Features.css";

import reactImg from "../../assets/images/react.png";
import tailwindImg from "../../assets/images/tailwind.png";
import hooksImg from "../../assets/images/hook.png";
import darkmodeImg from "../../assets/images/dark-mode.png";
import localizationImg from "../../assets/images/localization.png";
import reduxImg from "../../assets/images/redux-toolkit.png";
import colorsImg from "../../assets/images/colors.png";
import layoutImg from "../../assets/images/layout.png";
import typescriptImg from "../../assets/images/typescript.png";
import viteImg from "../../assets/images/vite.png";
import docsImg from "../../assets/images/documentation.png";
import updateImg from "../../assets/images/Update.png"
// import supportImg from "../../assets/images/support.png";

const features = [
  {
    image: reactImg,
    title: "Latest React",
    desc: "Elstar built with latest version of React.",
  },
  {
    image: tailwindImg,
    title: "Tailwind",
    desc: "Tailwind CSS is a first-utility framework.",
  },
  {
    image: hooksImg,
    title: "React Hooks",
    desc: "All component written in functional way.",
  },
  {
    image: darkmodeImg,
    title: "Dark Mode",
    desc: "Dark & light mode support included.",
  },
  {
    image: localizationImg,
    title: "Localization",
    desc: "Create apps in multiple languages.",
  },
  {
    image: reduxImg,
    title: "Redux Toolkit",
    desc: "Easy state management solution.",
  },
  {
    image: colorsImg,
    title: "Colors Options",
    desc: "Customize branding colors easily.",
  },
  {
    image: layoutImg,
    title: "Various Layout",
    desc: "Different layouts available.",
  },
  {
    image: typescriptImg,
    title: "TypeScript",
    desc: "Type-safe and scalable code.",
  },
  {
    image: viteImg,
    title: "Vite",
    desc: "Fast and efficient build tool.",
  },
  {
    image: docsImg,
    title: "Well Documented",
    desc: "Clean project documentation.",
  },
  {
    image : updateImg,
    title : "Constantly Update",
    desc : "Elstar is constantly updated to ensure."
  },
  // {
  //   image: supportImg,
  //   title: "Trusted Support",
  //   desc: "Support whenever you need help.",
  // },
];

function Features() {
  return (
    <section className="features">
      <div className="container">
        <div className="features-title">
        <h2>Amazing Features</h2>
        <p>
          Elstar is feature rich, yet not overly complex and easily extensible.
        </p>
      </div>

      <div className="features-grid">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-image">
              <img src={item.image} alt={item.title} />
            </div>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <button className="more-btn">
        And a lot more...
      </button>
      </div>
    </section>
  );
}

export default Features;