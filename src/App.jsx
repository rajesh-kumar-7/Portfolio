import React from 'react'
import HomePage from './components/HomePage'
import Education from './components/Education'
import About from './components/About'
import Navbar from './components/Navbar'
import Project from './components/Project'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Experience from './components/Experince'
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
const App = () => {
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 1800);

  return () => clearTimeout(timer);
}, []);

if (loading) {
  return <Loader />;
}
  return (
    <div>
      <Navbar/>
      <HomePage/>
      <About/>
      <Skills/>
      <Project/>
      <Experience/>
      <Education/>
      <Contact/>
    </div>
    
  )
}

export default App