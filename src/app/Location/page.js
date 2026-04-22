import React from 'react'
import Herosection from "@/components/herosection";
import Location from "@/components/location/location";
const Page = () => {
  return (
    <div>
          <Herosection
      title="Contact Us"
      description="By day we serve amazing healthy breakfasts, lunch and light supper, together with freshly pressed juices."
      image="/backimg/6.jpg"
    />
    <Location />
    </div>
  )
}

export default Page
