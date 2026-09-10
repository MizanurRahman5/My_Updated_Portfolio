import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar'
import React from 'react'  
import Particles from './components/Particles';
import ThreeModel from './components/ThreeModel';
import AboutSection from './components/AboutUs';
import LogoMarquee from './components/LogoMarqee';
import ExperienceSection from './components/Experience';
import ProjectsSection from './components/ProjectsSection';


function App() {
  return (
    <div>
      <div className=""></div>
     <HeroSection/>
     <LogoMarquee/>
     {/* <AboutSection/> */}
     <ExperienceSection/>
     <ProjectsSection/>
     {/* <Particles/> */}
     {/* <ThreeModel/> */}
    </div>
  )
}
export default App;
