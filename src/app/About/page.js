import HeroSection from '@/components/herosection'
import React from 'react'
import OurStoryTimeline from "@/components/about/journey"
import Experience from "@/components/about/experience"
import TeamCarousel from "@/components/home/carousal"
import CafeValues from "@/components/about/philosophy"
import TestimonialCarousel from "@/components/about/testimonials"
const Page = () => {
  return (
    <div className=''>
         <HeroSection
      title="About VIAJANTE"
      description="By day we serve amazing healthy breakfasts, lunch and light supper, together with freshly pressed juices."
      image="/backimg/1.jpg"
    />
  <OurStoryTimeline />
  <Experience />
  <TeamCarousel />
  <CafeValues/>
  < TestimonialCarousel />
    </div>
  )
}

export default Page
