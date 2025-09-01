
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import CheckBoxes from "./pages/CheckBoxes";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar />
      <div className="app-container">
        <section id="home" className="scroll-section">
          <Home />
        </section>
        <section id="about" className="scroll-section" style={{ scrollMarginTop: "130px" }}>
          <About />
        </section>
        <section id="service" className="scroll-section" >
          <Services />
        </section>
        <section id="card" className="scroll-section" style={{ scrollMarginTop: "130px" }}>
          <CheckBoxes />
        </section>
      </div>
      <div className="footer-section">
        <Footer />
      </div>
      </BrowserRouter>
    </>
  );
}

export default App;
