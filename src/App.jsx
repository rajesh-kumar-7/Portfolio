import React from 'react'
import HomePage from './components/HomePage'
import Education from './components/Education'
import About from './components/About'
import Navbar from './components/Navbar'
import Project from './components/Project'
import Skills from './components/Skills'
import Contact from './components/Contact'
const App = () => {
  return (
    <div>
      <Navbar/>
      <HomePage/>
      <About/>
      <Skills/>
      <Education/>
      <Project/>
      <Contact/>
    </div>
    
  )
}

export default App