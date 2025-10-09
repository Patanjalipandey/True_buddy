import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import Hero from '../Hero'
import Partners from '../Partners'
import About from '../About'
import Campaign from '../Campaign'
import Complaint from '../Complaint'
import Enforcement from '../Enforcement'
import FAQ from '../FAQ'
import GetInvolved from '../GetInvolved'
import Impact from '../Impact'
import MarketSurvey from '../MarketSurvey'
import Programs from '../Programs'
import Resources from '../Resources'
import Trainings from '../Trainings'
import Raid from '../raid/Raid'

const Homepage = () => {
  return (
    <div>
        <Hero/>
        <Partners/>
        <About/>
        <Campaign/>
        <Raid/>
        <Complaint/>
        <Enforcement/>
        <FAQ/>
        <GetInvolved/>
        <Impact/>
        <MarketSurvey/>
        <Programs/>
        <Resources/>
        <Trainings/>
    </div>
  )
}

export default Homepage