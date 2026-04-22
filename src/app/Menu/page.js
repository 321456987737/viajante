import HeroSection from '@/components/herosection'
import React from 'react'
import Menu from '@/components/menu/menu'
const Page = () => {
  return (
    <div>
       <HeroSection
      title="OUR MENU"
      description="By day we serve amazing healthy breakfasts, lunch and light supper, together with freshly pressed juices."
      image="/backimg/2.jpg"
    />
    <Menu />
    </div>
  )
}

export default Page
