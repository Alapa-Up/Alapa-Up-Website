import './App.css' 
import Navbar from "./components/Alapa-Up-Navbar.jsx";
import Home from "./components/Alapa-Up-Home.jsx";
import AboutUs from "./components/Alapa-Up-AboutUs.jsx";

function App() {
  return (
    <div className="min-h-screen">     
      <header className="nav-solid border-b border-white/20"> 
        <Navbar />
      </header>
      <div>
        <Home />
        <AboutUs />
        </div>

      <main>
      </main>
    </div>
  );
}

export default App;