import AboutUsDescription from '@/components/about-us/AboutUsDescription'
import AboutUsHero from '@/components/about-us/AboutUsHero'
import OurMission from '@/components/about-us/OurMission'
import OurTeam from '@/components/about-us/OurTeam'
import React from 'react'



const page = () => {
  return (
    <div>
        <AboutUsHero/>
        <AboutUsDescription />
        <OurTeam />
        <OurMission />
    </div>
  )
}

export default page