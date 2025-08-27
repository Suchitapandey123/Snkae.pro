"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Zap, Trophy, Medal, Award, BookOpen, Target, Brain, MessageCircle, Users, Calendar } from "lucide-react"

import Link from "next/link"
import { useEffect, useState } from "react"

// Import JSON data
import leaderboardData from "../../data/leaderboard.json"
import tutorialsData from "../../data/tutorials.json"
import communityData from "../../data/community.json"

export default function Homepage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getLevelBadgeColor = (level) => {
    switch (level) {
      case "EASY":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "MEDIUM":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "HARD":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "Intermediate":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "Advanced":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getIconComponent = (iconName) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen className="h-6 w-6" />
      case "Zap":
        return <Zap className="h-6 w-6" />
      case "Target":
        return <Target className="h-6 w-6" />
      case "Brain":
        return <Brain className="h-6 w-6" />
      default:
        return <BookOpen className="h-6 w-6" />
    }
  }

  // Instead of returning null, we'll render a basic skeleton or the actual content
  // with conditional rendering for animation effects

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
     

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background">
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
                {Array.from({ length: 400 }).map((_, i) => (
                  <div
                    key={i}
                    className="border border-primary/10"
                    style={{
                      animation: mounted ? `pulse ${2 + Math.random() * 2}s infinite ${Math.random() * 3}s` : 'none',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
            <div className="space-y-8">
              {/* Main Title */}
              <div className="space-y-4">
                <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold font-mono text-primary"
                  style={{ animation: mounted ? 'snakeGlow 2s infinite' : 'none' }}>
                  snkae.pro
                </h1>
                <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-secondary"
                  style={{ animation: mounted ? 'neonFlicker 3s infinite' : 'none' }}>
                  Control the Snake. Conquer the Grid!
                </p>
              </div>

              {/* Description */}
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Experience the classic Snake game like never before. Modern graphics, competitive leaderboards, and an
                active gaming community await you.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/play">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold group"
                    style={{ animation: mounted ? 'snakeGlow 2s infinite' : 'none' }}
                  >
                    <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    Play Now
                  </Button>
                </Link>
                <Link href="/leaderboard">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-8 py-4 text-lg font-semibold bg-transparent"
                  >
                    <Zap className="mr-2 h-5 w-5" />
                    View Leaderboard
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-12 max-w-md mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Players</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">50M+</div>
                  <div className="text-sm text-muted-foreground">Games Played</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">999</div>
                  <div className="text-sm text-muted-foreground">High Score</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leaderboard Preview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-primary mb-4 font-mono">Top Players</h2>
              <p className="text-xl text-muted-foreground">See how you stack up against the best</p>
            </div>

            <Card className="bg-card border-primary/20">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {leaderboardData.players.slice(0, 5).map((entry) => (
                    <div
                      key={entry.rank}
                      className={`flex items-center justify-between p-4 rounded-lg transition-all duration-200 hover:bg-primary/5 ${
                        entry.rank <= 3 ? "bg-secondary/10 border border-secondary/20" : "bg-muted/10"
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-12 h-12">{getRankIcon(entry.rank)}</div>
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{entry.avatar}</span>
                          <div>
                            <p className="font-semibold text-foreground">{entry.name}</p>
                            <Badge variant="outline" className={`text-xs ${getLevelBadgeColor(entry.level)}`}>
                              {entry.level}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{entry.score.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">points</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <Link href="/leaderboard">
                    <Button className="bg-primary hover:bg-primary/90">View Full Leaderboard</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tutorials Preview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-primary mb-4 font-mono">Learn & Master</h2>
              <p className="text-xl text-muted-foreground">Master the art of Snake with our comprehensive guides</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {tutorialsData.tutorials.slice(0, 4).map((tutorial) => (
                <Card
                  key={tutorial.id}
                  className="bg-card border-primary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-primary/20 text-primary group-hover:bg-secondary/20 group-hover:text-secondary transition-colors">
                          {getIconComponent(tutorial.icon)}
                        </div>
                        <CardTitle className="text-xl">{tutorial.title}</CardTitle>
                      </div>
                      <Badge variant="outline" className={`${getDifficultyColor(tutorial.difficulty)}`}>
                        {tutorial.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{tutorial.description}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-secondary">Key Tips:</h4>
                      <ul className="space-y-1">
                        {tutorial.tips.slice(0, 2).map((tip, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-start">
                            <span className="text-primary mr-2">•</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link href="/tutorials">
                <Button
                  variant="outline"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  View All Tutorials
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* New Content Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-primary mb-4 font-mono">Welcome to snkae.pro</h2>
              <p className="text-xl text-muted-foreground">The Ultimate Multiplayer Snake Game</p>
            </div>

            <div className="space-y-6 text-muted-foreground">
              <p>If you are searching for a fast paced, addictive, and thrilling online game where your only mission is to grow, survive, and dominate, then snkae.pro is your new digital playground. Our multiplayer snake inspired game brings players together from across the world to compete in one arena where survival depends on quick reflexes, clever moves, and strategic thinking.  If you are here to casually slither around or to prove yourself as the ultimate giant worm, the excitement never ends.</p>
              
              <p>At snkae.pro, every match is a new opportunity. The moment you enter the arena, you are just a small worm trying to survive in a vast battlefield. But with patience, skill, and sharp tactics, you can eat glowing pellets, grow bigger, and take on your rivals. The thrill comes from knowing that every twist, every turn, and every decision can mean the difference between becoming the champion or becoming someone else's meal.</p>
              
              <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">Multiplayer Fun Like Never Before</h3>
              <p>What makes snkae.pro unique is its real time multiplayer experience. You're not just playing against computer bots you're competing against players worldwide. Every move you make affects the outcome of the game, creating an unpredictable and electrifying atmosphere. Challenge your friends to see who can survive longer, or jump into the global arena and measure yourself against the best.</p>
              
              <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">Simple Controls, Endless Strategy</h3>
              <p>Our game is easy to start but difficult to master. Use intuitive controls to guide your worm, collect pellets, and grow larger. The larger you grow, the harder it becomes to maneuver but that's where the real strategy lies. Outsmart your rivals by trapping them, cutting off their path, and making clever moves. Every second counts, and the adrenaline never stops.</p>
              
              <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">Why Play snkae.pro?</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Global Competition: Face off against players worldwide in real time battles.</li>
                <li>No Downloads Needed: Play instantly in your browser without any complicated setup.</li>
                <li>Fast Paced Action: Matches are exciting and unpredictable, keeping you on your toes.</li>
                <li>Social Play: Challenge your friends, compare scores, and build rivalries.</li>
                <li>Free to Play: Jump in anytime no cost, no hassle, just pure gaming fun.</li>
              </ul>
              
              <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">Community and Connection</h3>
              <p>At snkae.pro, we believe gaming is about more than just winning it's about connecting. Our platform brings together players of all ages, from beginners to seasoned gamers, into a vibrant community. Every slither is a chance to meet new people, share strategies, and enjoy lighthearted competition.</p>
              
              <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">Tips for Survival</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Patience Pays Off: Don't rush in at the beginning take time to grow steadily.</li>
                <li>Stay Alert: Keep an eye on the movements of bigger worms they might be planning to trap you.</li>
                <li>Use Speed Wisely: Boost at the right moment to escape or cut off a rival.</li>
                <li>Plan Your Path: Think ahead and avoid boxing yourself in.</li>
                <li>Take Risks When Needed: Sometimes the boldest move earns the biggest rewards.</li>
              </ul>
              
              <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">Play Anywhere, Anytime</h3>
              <p>Because snkae.pro is web based, you can play it on your desktop, laptop, or even on your mobile browser.  If you're at home, taking a break at work, or just killing time, our arena is always open.</p>
              
              <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">The Arena Awaits You</h3>
              <p>Imagine a vast battlefield filled with glowing pellets and hungry worms, each determined to climb to the top. Your mission? Outlast, outmaneuver, and outgrow them all. One wrong move and it's game over, but survive long enough, and your name could top the global leaderboard.</p>
              
              <p>Join thousands of players who have already discovered the thrill of snkae.pro. Every match is different, every opponent is unique, and every victory feels sweeter than the last.</p>
              
              <p className="text-xl font-semibold text-primary mt-8 text-center">So why wait? Enter the arena today and prove your skills. Slither. Grow. Survive. Dominate. That's the spirit of snkae.pro.</p>
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/play">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold">
                  <Play className="mr-2 h-5 w-5" />
                  Join the Game Now
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Community Preview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-primary mb-4 font-mono">Join the Community</h2>
              <p className="text-xl text-muted-foreground">Connect with thousands of Snake enthusiasts worldwide</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Recent Posts Preview */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-2xl font-bold text-secondary">Recent Discussions</h3>
                <div className="space-y-4">
                  {communityData.posts.slice(0, 2).map((post) => (
                    <Card
                      key={post.id}
                      className="bg-card border-primary/20 hover:border-secondary/40 transition-all duration-200"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{post.avatar}</span>
                          <div>
                            <p className="font-semibold text-foreground">{post.author}</p>
                            <p className="text-sm text-muted-foreground">{post.timestamp}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <h4 className="font-semibold text-lg text-primary">{post.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{post.content}</p>
                        <div className="flex items-center space-x-4 pt-2">
                          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                            <MessageCircle className="h-4 w-4" />
                            <span>{post.replies} replies</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                            <span>❤️</span>
                            <span>{post.likes} likes</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Community Stats */}
              <div className="space-y-6">
                <Card className="bg-card border-secondary/20">
                  <CardHeader>
                    <CardTitle className="text-secondary flex items-center">
                      <Users className="mr-2 h-5 w-5" />
                      Community Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Members</span>
                      <span className="font-bold text-primary">
                        {communityData.stats.totalMembers.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Online Now</span>
                      <span className="font-bold text-secondary">{communityData.stats.onlineNow.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Posts Today</span>
                      <span className="font-bold text-accent">{communityData.stats.postsToday}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-primary flex items-center">
                      <Calendar className="mr-2 h-5 w-5" />
                      Next Event
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="p-3 rounded-lg bg-muted/20 border border-muted/30">
                      <h4 className="font-semibold text-secondary">{communityData.events[0].title}</h4>
                      <p className="text-sm text-muted-foreground">{communityData.events[0].date}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">
                          {communityData.events[0].participants} participants
                        </span>
                        <span className="text-sm">{communityData.events[0].prize}</span>
                      </div>
                      </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <MessageCircle className="mr-2 h-4 w-4" />
                Join Community
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
     
    </div>
  )
}

// Add the CSS animations directly to the component
const styles = `
@keyframes pulse {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 0.5; }
}

@keyframes snakeGlow {
  0%, 100% { text-shadow: 0 0 5px rgba(66, 153, 225, 0.7), 0 0 10px rgba(66, 153, 225, 0.5); }
  50% { text-shadow: 0 0 20px rgba(66, 153, 225, 0.9), 0 0 30px rgba(66, 153, 225, 0.7); }
}

@keyframes neonFlicker {
  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
    text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 15px #0073e6, 0 0 20px #0073e6;
    opacity: 1;
  }
  20%, 24%, 55% {
    text-shadow: none;
    opacity: 0.7;
  }
}
`

// Add the styles to the document head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style")
  styleSheet.innerText = styles
  document.head.appendChild(styleSheet)
}