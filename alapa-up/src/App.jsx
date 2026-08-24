import './App.css' 
import Navbar from "./components/Alapa-Up-Navbar.jsx";
import Home from "./components/Alapa-Up-Home.jsx";
import AboutUs from "./components/Alapa-Up-AboutUs.jsx";
import Projects from "./components/Alapa-Up-Projects.jsx";

function App() {
  return (
    <div className="min-h-screen">     
      <header className="sticky top-0 z-50 w=full nav-solid"> 
        <Navbar />
      </header>
      <div>
        <Home />
        <AboutUs />
        <Projects />
        </div>

      <main>
      </main>
    </div>
  );
}

export default App;