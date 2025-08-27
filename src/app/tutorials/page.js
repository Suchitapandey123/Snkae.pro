import React from 'react'
import Tutorials from './component/Tutorials'

export const metadata = {
  title: 'Snkae Game Tutorials | Tips & Tricks to Score High',
  description: 'Explore our tutorials to master Snkae, learn strategies, and improve your gameplay.',
  alternates: { canonical: 'https://snkae.pro/tutorials' },
};


const page = () => {
  return (
   <>
   <Tutorials/>
   </>
  )
}



export default page