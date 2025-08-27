"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, Zap, Users, Shield, Heart, Globe, Trophy, Target, Sparkles } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
     

      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6 font-mono">About snkae.pro</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn about our mission, values, and the story behind the game that's captivating players worldwide.
            </p>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-primary mb-4">Our Story</h2>
            </div>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>At snkae.pro, we've built more than just a game we've created an experience where skill, competition, and fun come together. Our goal is to bring players from across the globe into one shared digital space where they can compete, connect, and challenge themselves in a simple yet endlessly exciting format.</p>
              
              <p>We are passionate about making games that are easy to play but tough to master. Inspired by classic snake mechanics, we wanted to take that nostalgia and transform it into a modern multiplayer experience. With smooth gameplay, global servers, and a lively community, snkae.pro is the result of our vision to make gaming instantly accessible to everyone.</p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-primary mb-4">Our Mission</h2>
            </div>
            
            <Card className="bg-card border-primary/20">
              <CardContent className="p-8">
                <p className="text-xl text-muted-foreground text-center italic">
                  "Our mission is to deliver free, fast, and fun multiplayer gaming to anyone, anywhere. We believe that the best games don't require complicated rules or expensive hardware. Instead, they rely on creativity, community, and competition. With snkae.pro, all you need is an internet connection and the drive to survive in the arena."
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-primary mb-4">Our Values</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card border-primary/20 hover:border-secondary/40 transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-green-500/20 text-green-500">
                      <Globe className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Accessibility</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Play instantly without downloads or barriers. Our game works on any device with a web browser.</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20 hover:border-secondary/40 transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-blue-500/20 text-blue-500">
                      <Users className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Community</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">We aim to foster friendly competition where everyone feels welcome and included.</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20 hover:border-secondary/40 transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-amber-500/20 text-amber-500">
                      <Shield className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Fair Play</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Matches are skill based, not pay to win. Everyone has an equal chance to reach the top.</p>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-primary/20 hover:border-secondary/40 transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-purple-500/20 text-purple-500">
                      <Zap className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">Innovation</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">We constantly improve gameplay to keep it fresh and engaging for our community.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Inspiration Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-primary mb-4">Why We Created snkae.pro</h2>
            </div>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>The inspiration behind snkae.pro was the joy of simple games that could still deliver endless fun. In today's fast paced digital world, people want something quick, engaging, and rewarding. We designed snkae.pro to fill that space a browser game you can play casually yet still find deeply competitive.</p>
            </div>
          </div>
        </section>

        {/* Community Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-primary mb-4">Our Community</h2>
            </div>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>Since launch, thousands of players have joined our arena daily. From casual players looking to pass time to hardcore gamers chasing leaderboard glory, our community is diverse and ever growing. We are constantly listening to feedback, hosting events, and working to make the platform even better.</p>
              
              <p className="text-xl font-semibold text-primary text-center mt-8">At snkae.pro, you're never just a player you're part of something bigger.</p>
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/play">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold">
                  <Play className="mr-2 h-5 w-5" />
                  Join Our Community
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
     
    </div>
  )
}