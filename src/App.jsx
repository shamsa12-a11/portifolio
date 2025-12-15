
import { useState } from 'react';
import Home from './components/navbar';
import Navbar from './components/navbar';
import Hero from './components/hero';
import About from './components/about';
import Skills from './components/skills';
import Projects from './components/projects';
import Contact from './components/contact';


function MyApp() {
 

  return (
    <div>
      <Navbar/>
      <Hero />
      <About />
      <Skills/>
      <Projects/>
      <Contact/>




    </div>
  );
}
export default MyApp
