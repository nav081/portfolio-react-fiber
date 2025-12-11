import { useState } from 'react';
import AboutHero from './views/AboutHero'
import About from './views/About'
import LoadingScreen from './components/LoadingScreen'
import './App.css'
import './styles/transitions.css'

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleFinish = () => {
    setFadeOut(true);
    setTimeout(() => setLoaded(true), 600); // wait for fade-out
  };

  return (
    <>
      {!loaded && (
        <div className={`fade-container ${fadeOut ? 'fade-out' : 'fade-in'}`}>
          <LoadingScreen onFinish={handleFinish} />
        </div>
      )}
      {loaded && (
        <div className="fade-container fade-in">
          <AboutHero />
        </div>
      )}
    </>
  );
}

