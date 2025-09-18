import React from 'react'
import Navbar from '../components/Navbar.jsx'
import Herosection from '../components/herosection.jsx'
import Cards from '../components/Cards.jsx'
import FeatureSection from '../components/FeatureSection.jsx'
import ContactForm from '../components/contactForm.jsx'
import Faq from '../components/Faq.jsx'
import FooterSection from '../components/FooterSection.jsx'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Herosection/>
      <Cards/>
      <FeatureSection/>
      <Faq/>
      <ContactForm/>
      <FooterSection/>
    </div>
  )
}

export default Home
