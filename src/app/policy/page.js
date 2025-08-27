import React from 'react'
import Policy from './component/Policy'

export const metadata = {
  title: 'Privacy Policy | Snkae Game',
  description: 'Learn how Snkae.pro collects, uses, and protects your data while you enjoy the game.',
  alternates: { canonical: 'https://snkae.pro/policy' },
};

const page = () => {
  return (
   <>
   <Policy/>
   </>
  )
}



export default page