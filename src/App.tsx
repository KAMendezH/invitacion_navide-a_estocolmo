// CSS
import './App.css';


// ICONS
import { GiPineTree } from "react-icons/gi";
import { FaArrowDown } from "react-icons/fa";



// COMPONENTS
import MainSection from './assets/sections/main_section';
import Division from './assets/components/division/division';

const App = () => {
  return (
    <div style={{overflowY: "auto", minHeight: "100vh", width: "100%", maxWidth: "330px", margin: "0 auto", position:"relative"}}>
      <section className="banner">
        {/* header */}
        <header className='banner__header'>
          <span>
            <GiPineTree className='header__icon' />
            <p>Christmas</p>
          </span>

        </header>

        {/* MAIN CONTENT */}
        <main className='banner__main'>
          <div>
            <Division />
            <div style={{ marginBottom: ".5rem" }}>
              <h1 style={{ color: "#ebe9e9" }}>Festejo</h1>
              <h1 style={{ color: "var(--gold)", textDecoration: "underline" }}>Navideño</h1>
            </div>
            <p>Una mágica experiencia en compañía</p>
            
          </div>
        </main>

        <footer className='banner__footer'>
          <span>
            <FaArrowDown className='banner__footer__icon' />
          </span>
        </footer>

      </section>
        <MainSection />
    </div>
  );
};

export default App;
