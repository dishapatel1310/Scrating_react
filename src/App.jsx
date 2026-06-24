import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Features from "./components/Features/Features";
import Layout from "./components/layout/layout";
import Demo from "./components/Demo/Demo";
import ComponentsPage from "./components/ComponentsPage/ComponentsPage";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <Layout />
      <Demo />
      <ComponentsPage />
      <Footer />
    </>
  );
}

export default App;

// import React from 'react'
// import Demo from './Demo'

// const App = (props) => {
//   let array =[10,20,30,50,40];
//   console.log(props)
//   return (
//     <div>
//       <div>
//         <h1>{props.name}</h1>
//         <h1>{props.city}</h1>
//         <h1>{props.roll}</h1>
//         <h1>{props.course}</h1>
//         <Demo name={array}/>
//       </div>
//     </div>
//   )
// }

// export default App
