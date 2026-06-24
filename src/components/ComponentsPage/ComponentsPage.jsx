import "./ComponentsPage.css";

const components = [
  "Button", "Alert", "Dialog", "Drawer",
  "Progress", "Skeleton", "Spinner", "Toast",
  "Avatar", "Badge", "Calendar", "Card",
  "Table", "Tag", "Timeline", "Tooltip",
  "Checkbox", "DatePicker", "Form Control", "Input",
  "Input Group", "Radio", "Segment", "Select",
  "Switcher", "Time Input", "Upload", "Dropdown",
  "Menu", "Pagination", "Steps", "Tabs"
];

function ComponentsPage() {
  return (
    <div className="components-section ">
      <div className="container">
        <div className="components-container">
        <h1>Prebuilt Component</h1>

        <p className="description">
          Tailwind is a very popular CSS framework, but there is no better
          react adapted component library on the web, however, this problem
          is solved here. Elstar provides many full-featured base UI
          components that can cover most front-end development use cases.
        </p>

        <div className="component-grid">
          {components.map((item, index) => (
            <div className="component-card" key={index}>
              <span className="icon">◻</span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="btn-wrapper">
          <button className="view-btn">
            View all components
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default ComponentsPage;