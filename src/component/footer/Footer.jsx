import React from 'react'
import Link from "next/link"

const Footer = () => {
  return (
    <>
   
<footer className="border-t border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="text-2xl font-bold font-mono text-primary snake-glow">snkae.pro</div>
              <p className="text-muted-foreground">
                The ultimate Snake gaming experience with modern graphics and competitive gameplay.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Game</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/play" className="hover:text-primary transition-colors">Play Now</Link></li>
                <li><Link href="/tutorials" className="hover:text-primary transition-colors">How to Play</Link></li>
                <li><Link href="/leaderboard" className="hover:text-primary transition-colors">Leaderboard</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Community</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="contact" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="policy" className="hover:text-primary transition-colors">Privacy-Policy</a></li>
                <li><a href="termsAndCondition" className="hover:text-primary transition-colors">Terms And Condition</a></li>
              </ul>
            </div>

            <div className="space-y-4">
  <h3 className="text-lg font-semibold">Support</h3>
  <ul className="space-y-2 text-muted-foreground">
    <li>
      <p className="text-sm">
        📍 Address: 123 Main Street, New Delhi, India
      </p>
    </li>
    <li>
      <p className="text-sm">
        📞 Phone: <a href="tel:+911234567890" className="hover:text-primary transition-colors">+91 12345 67890</a>
      </p>
    </li>
    <li>
      <p className="text-sm">
        📧 Email: <a href="mailto:support@snkae.pro" className="hover:text-primary transition-colors">support@snkae.pro</a>
      </p>
    </li>
  </ul>
</div>

          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 snkae.pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}



export default Footer