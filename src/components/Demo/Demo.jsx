// isme sirf card or img add krni hai

import "./Demo.css";

import projectDashboard from "../../assets/images/dashboard.png";
import projectList from "../../assets/images/project-list-light.jpg";
import crmDashboard from "../../assets/images/crm-dashboard-light.jpg";
import crmCalendar from "../../assets/images/crm-calendar-light.jpg";
import crmCustomers from "../../assets/images/crm-customers-light.jpg";
import crmCustomerDetail from "../../assets/images/crm-customer-detail-light.jpg";

const demoData = [
  {
    id: 1,
    title: "Project - Dashboard",
    image: projectDashboard,
  },
  {
    id: 2,
    title: "Project - List",
    image: projectList,
  },
  {
    id: 3,
    title: "CRM - Dashboard",
    image: crmDashboard,
  },
  {
    id: 4,
    title: "CRM - Calendar",
    image: crmCalendar,
  },
  {
    id: 5,
    title: "CRM - Customers",
    image: crmCustomers,
  },
  {
    id: 6,
    title: "CRM - Customer Details",
    image: crmCustomerDetail,
  },
];

function Demo() {
  return (
    <section className="demo-section ">
      <div className="container">
        <div className="demo-container">
        <div className="demo-heading">
          <h2>Outstanding Demos</h2>
          <p>
            Check out our wide variety of application examples and
            professionally designed dashboard screens.
          </p>
        </div>

        <div className="demo-grid">
          {demoData.map((item) => (
            <div className="demo-card" key={item.id}>
              <div className="demo-img">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="demo-content">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}

          <div className="demo-card more-card">
            <h3>And More...</h3>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Demo;