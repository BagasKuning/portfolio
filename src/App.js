import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./pages/Home/Hero";
import Motto from "./pages/Home/Motto";
import About from "./pages/Home/About";
import Project from "./pages/Home/Project";
import Experience from "./pages/Home/Experience";

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Project />
        <Experience />
        <Motto />
      </main>
      <Footer />
    </div>
  );
}

export default App;
