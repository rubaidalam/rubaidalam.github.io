import React from "react";
import Hero from "../Hero/Hero";
import AboutMe from "../AboutMe/AboutMe";
import Skills from "../Skills/Skills";
import Career from "../Career/Career";
import Projects from "../Projects/Projects";
import Testimonials from "../Testimonials/Testimonials";
import Contact from "../Contact/Contact";
import Services from "../Services/Services";

const Home = () => {
  return (
    <div className="divide-y divide-base-300/40">
      <Hero />
      <AboutMe />
      <Services />
      <Skills />
      <Career />
      <Projects />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default Home;
