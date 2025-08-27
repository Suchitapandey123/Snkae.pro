import React from 'react'
import Terms from './component/Terms'

export const metadata = {
  title: 'Terms and Conditions | Snkae Game',
  description: 'Read the terms and conditions for playing Snkae game, including user responsibilities and guidelines.',
  alternates: { canonical: 'https://snkae.pro/termsAndCondition' },
};


const page = () => {
  return (
   <>
   <Terms/>
   </>
  )
}



export default page