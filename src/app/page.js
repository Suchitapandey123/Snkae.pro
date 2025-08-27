import React from 'react'
import HomePage from "../component/homepage/Homepage"; 

export const metadata = {
  title: 'Snkae Game | Play Online and Enjoy Fun Challenges',
  description: 'Play Snkae online, challenge your friends, and enjoy high scores in a fun and interactive game experience.',
  alternates: { canonical: 'https://snkae.pro/' },
};

export default function Home() {
  return (
    <main>
      <HomePage />
    </main>
  )
}