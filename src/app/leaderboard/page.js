import React from 'react'
import Leaderboard from './component/Leaderboard'

export const metadata = {
  title: 'Snkae Leaderboard | Top Players and High Scores',
  description: 'Check the Snkae leaderboard to see top players and compete for the highest score in the game.',
  alternates: { canonical: 'https://snkae.pro/leaderboard' },
};


const page = () => {
  return (
   <>
   <Leaderboard/>
   </>
  )
}



export default page