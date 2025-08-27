import React from 'react'
import Contact from './component/Contact'


export const metadata = {
  title: 'Contact Us | Reach the Team at Snkae.pro',
  description: 'Got questions, suggestions, or need support? Contact the Snkae team directly through our official contact page.',
  alternates: { canonical: 'https://snkae.pro/contact' },
};

const page = () => {
  return (
   <>
   <Contact/>
   </>
  )
}



export default page