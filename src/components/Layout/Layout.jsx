import React from "react";
import "./Layout.css";

import dashboardImg from "../../assets/images/dashboard.png";

function Layout() {
  const layouts = [
    {
      title: "Modern",
      desc: "Well-structured layout with visual hierarchy of navigation bars showing content area",
      active: true,
    },
    {
      title: "Classic",
      desc: "Typical dashboard layout, composed of side navigation and a dim content area which makes widget within visible at a glance",
    },
    {
      title: "Stacked Side",
      desc: "Also has a side navigation & content area layout, but it has layered side navigation, its suitable for app with complex navigation structure",
    },
    {
      title: "Simple",
      desc: "This layout vertically composition by a horizontal navigation & content area with limited width",
    },
    {
      title: "Decked",
      desc: "Has the same structure as simple layout, but with an additional layer on navigation to accommodate more content",
    },
  ];

  return (
    <section className="layout-section">
      <div className="container">
              <div className="layout-container">
        <div className="layout-header">
          <h2>Ready-to-use page layouts</h2>

          <p>
            Every page in Elstar applied a pre-built layout, which makes it very
            easy to switch individual page designs or create a new page. It is
            possible to keep your pages consistent across your application or to
            use different layouts for different routes.
          </p>
        </div>

        <div className="layout-content">
          {/* Left Side */}
          <div className="layout-list">
            {layouts.map((item, index) => (
              <div
                key={index}
                className={`layout-card ${item.active ? "active-layout" : ""}`}
              >
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Side */}

          <div className="layout-preview">
            <img src={dashboardImg} alt="Dashboard Preview" />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Layout;
