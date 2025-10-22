import React from 'react'
import Home from "../main_components/home";
import KeyConcept from '../main_components/keyConcept';
import OurOngoingProjects from './OurOngoingProjects';
import Testimonials from '../main_components/testimonials';
import Ourservices from './our-services';
import Footer from './footer';

function Home_Component() {
  return (
    <>
    <Home/>
    <KeyConcept/>
    <OurOngoingProjects/>
    <Ourservices/>
    <Testimonials/>
    <Footer/>

    </>
  )
}

export default Home_Component