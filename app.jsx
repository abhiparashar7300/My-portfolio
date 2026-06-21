import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Contact from './components/Contact';
import './App.css';

function App() {
  const [active, setActive] = useState('home');

  const renderSection = () => {
    if (active === 'home')       return <Home setActive={setActive} />;
    if (active === 'projects')   return <Projects />;
    if (active === 'about')      return <About />;
    if (active === 'experience') return <Experience />;
    if (active === 'contact')    return <Contact />;
  };

  return (
    <div className="port">
      <Navbar active={active} setActive={setActive} />
      <div className="section-wrapper">
        {renderSection()}
      </div>
    </div>
  );
}

export default App;