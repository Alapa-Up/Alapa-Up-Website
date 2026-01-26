import './App.css' 
import Navbar from "./components/Alapa-Up-Navbar.jsx";
import Home from "./components/Alapa-Up-Home.jsx";
import Projects from './components/Alapa-Up-Projects.jsx';

function App() {
  return (
    <div className="min-h-screen">     
      <header className="nav-solid border-b border-white/20"> 
        <Navbar />
      </header>
      <div>
        <Projects/>
        {/* <Home /> */}
        </div>

      <main>
      </main>
    </div>
  );
}

export default App;