import React from 'react'
import Play from './component/Play'

export const metadata = {
  title: 'Play Snkae Online | Start Your Game Now',
  description: 'Jump into the Snkae game and enjoy endless fun. Play online now and aim for the highest score!',
  alternates: { canonical: 'https://snkae.pro/play' },
};


const page = () => {
  return (
   <>
   <Play/>
   </>
  )
}



export default page