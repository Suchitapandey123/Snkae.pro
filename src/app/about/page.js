import React from 'react'
import About from './component/About'

export const metadata = {
  title: 'About Snkae Game | Learn More About Us',
description: 'Discover the story behind Snkae game, our mission, and how we create a fun and engaging gaming experience.',
  alternates: {
    canonical: 'https://snkae.pro/about',
  },
}

const page = () => {
  return (
   <>
   <About/>
   </>
  )
}



export default page