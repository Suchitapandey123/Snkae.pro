"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Shield, UserCheck, Gamepad, User, AlertTriangle, Ban, Copyright } from "lucide-react"
import Link from "next/link"

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      

      <main>
        {/* Hero Section */}
        <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-6 font-mono">Terms and Conditions</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground">
                  These Terms and Conditions govern your use of snkae.pro. By accessing and playing the game, you agree to comply with the following terms:
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Eligibility Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 rounded-lg bg-blue-500/20 text-blue-500">
                <UserCheck className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Eligibility</h2>
            </div>
            
            <Card className="bg-card border-primary/20">
              <CardContent className="p-6">
                <p className="text-lg text-muted-foreground">
                  The game is open to users worldwide. By playing, you confirm that you are of legal age in your country or have parental consent.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Use of Service Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 rounded-lg bg-green-500/20 text-green-500">
                <Gamepad className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Use of Service</h2>
            </div>
            
            <Card className="bg-card border-primary/20">
              <CardContent className="p-6">
                <p className="text-lg text-muted-foreground">
                  You may use snkae.pro for personal, non commercial entertainment only. Any attempt to exploit, cheat, or disrupt gameplay is strictly prohibited.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Account Rules Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 rounded-lg bg-amber-500/20 text-amber-500">
                <User className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Account Rules</h2>
            </div>
            
            <div className="space-y-4">
              <Card className="bg-card border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <Ban className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">Do not share your account with others.</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <Ban className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">Do not use offensive or inappropriate usernames.</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <Ban className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">Respect other players in the arena.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Intellectual Property Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 rounded-lg bg-purple-500/20 text-purple-500">
                <Copyright className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Intellectual Property</h2>
            </div>
            
            <Card className="bg-card border-primary/20">
              <CardContent className="p-6">
                <p className="text-lg text-muted-foreground">
                  All rights to the game, website design, and branding belong to snkae.pro. You may not copy, reproduce, or redistribute content without permission.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Limitation of Liability Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 rounded-lg bg-red-500/20 text-red-500">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Limitation of Liability</h2>
            </div>
            
            <Card className="bg-card border-primary/20">
              <CardContent className="p-6">
                <p className="text-lg text-muted-foreground">
                  snkae.pro is not responsible for any damages or losses resulting from gameplay or technical issues. Play at your own risk.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Termination Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 rounded-lg bg-orange-500/20 text-orange-500">
                <Ban className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-primary">Termination</h2>
            </div>
            
            <Card className="bg-card border-primary/20">
              <CardContent className="p-6">
                <p className="text-lg text-muted-foreground">
                  We reserve the right to suspend accounts that violate these terms.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Agreement Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <p className="text-lg text-muted-foreground mb-6">
              By continuing to use snkae.pro, you agree to these Terms and Conditions.
            </p>
            <p className="text-sm text-muted-foreground">
              For any questions about these Terms and Conditions, please contact us.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
     
    </div>
  )
}