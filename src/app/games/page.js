import React from 'react'
import Games from './component/Games'


export const metadata = {
  title: 'Play Snkae Online | Start Your Game Now',
  description: 'Jump into the Snkae game and enjoy endless fun. Play online now and aim for the highest score!',
  alternates: {
    canonical: 'https://snkae.pro/games',
  },
};


const page = () => {
  return (
   <>
   <Games/>
   </>
  )
}



export default page