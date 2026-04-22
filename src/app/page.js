import React from 'react'
import HeroSection from '@/components/herosection'
import Welcome from '@/components/home/welcome'
import About from '@/components/home/about'
import Menusection from '@/components/home/menu'
import TeamCarousel from "@/components/home/carousal"
import Gallery from '@/components/home/gallery'
import Location from '@/components/home/location'
const Page = () => {
  return (
    <div className=''>
         <HeroSection
      title="WELCOME TO VIAJANTE"
      description="By day we serve amazing healthy breakfasts, lunch and light supper, together with freshly pressed juices."
      image="/hero.jpg"
    />
    <Welcome />
    <About />
    <Menusection/>
    <TeamCarousel/>
    <Gallery />
    <Location />
    </div>
  )
}

export default Page
