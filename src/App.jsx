import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import About from './components/About';
import Skills from './components/Skills';
import Project from './components/Project';
import Experience from './components/Experince';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Loader from './components/Loader';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1100);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-[#fafaf9] text-slate-900 font-sans selection:bg-red-500 selection:text-white">
      <Navbar />
      <main>
        <HomePage />
        <About />
        <Skills />
        <Project />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
};

export default App;
