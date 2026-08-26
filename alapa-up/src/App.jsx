import './App.css';
import Navbar   from './components/Alapa-Up-Navbar.jsx';
import Home     from './components/Alapa-Up-Home.jsx';
import AboutUs  from './components/Alapa-Up-AboutUs.jsx';
import Services from './components/Alapa-Up-Services.jsx';
import Projects from './components/Alapa-Up-Projects.jsx';
import Contact  from './components/Alapa-Up-Contact.jsx';
import Footer   from './components/Alapa-Up-Footer.jsx';

function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 w-full">
        <Navbar />
      </header>

      <main>
        <Home />
        <AboutUs />
        <Services />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
