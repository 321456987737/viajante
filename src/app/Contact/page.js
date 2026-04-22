import React from 'react'
import ContactForm from "../../components/contact/form"
import OpeningHours from "../../components/contact/openinghours"
import Faqs from "../../components/contact/faqs"
import HeroSection from '@/components/herosection'
const Page = () => {
  return (
    <div>
        <HeroSection
      title="CONTACT AT VIAJANTE"
      description="By day we serve amazing healthy breakfasts, lunch and light supper, together with freshly pressed juices."
      image="/backimg/6.jpg"
    />
      <ContactForm/>
      <OpeningHours/>
      <Faqs/>
    </div>
  )
}

export default Page
