"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trophy, Medal, Award, Home, Play, Users, Clock } from "lucide-react"
import Link from "next/link"

const mockLeaderboard = [
  {
    rank: 1,
    name: "SnakeMaster99",
    score: 2450,
    level: "HARD",
    avatar: "🐍",
    gamesPlayed: 156,
    lastPlayed: "2 hours ago",
  },
  {
    rank: 2,
    name: "GridConqueror",
    score: 2180,
    level: "HARD",
    avatar: "👑",
    gamesPlayed: 203,
    lastPlayed: "5 hours ago",
  },
  { rank: 3, name: "NeonGamer", score: 1950, level: "MEDIUM", avatar: "⚡", gamesPlayed: 89, lastPlayed: "1 day ago" },
  {
    rank: 4,
    name: "PixelHunter",
    score: 1820,
    level: "HARD",
    avatar: "🎯",
    gamesPlayed: 134,
    lastPlayed: "3 hours ago",
  },
  {
    rank: 5,
    name: "RetroVibes",
    score: 1650,
    level: "MEDIUM",
    avatar: "🕹️",
    gamesPlayed: 67,
    lastPlayed: "6 hours ago",
  },
  {
    rank: 6,
    name: "CodeSlither",
    score: 1480,
    level: "MEDIUM",
    avatar: "💻",
    gamesPlayed: 98,
    lastPlayed: "12 hours ago",
  },
  { rank: 7, name: "ArcadeKing", score: 1320, level: "EASY", avatar: "👾", gamesPlayed: 45, lastPlayed: "1 day ago" },
  {
    rank: 8,
    name: "GameChaser",
    score: 1150,
    level: "MEDIUM",
    avatar: "🏃",
    gamesPlayed: 78,
    lastPlayed: "8 hours ago",
  },
  {
    rank: 9,
    name: "SnakeWhisperer",
    score: 1050,
    level: "EASY",
    avatar: "🎮",
    gamesPlayed: 34,
    lastPlayed: "2 days ago",
  },
  {
    rank: 10,
    name: "DigitalNinja",
    score: 980,
    level: "MEDIUM",
    avatar: "🥷",
    gamesPlayed: 56,
    lastPlayed: "4 hours ago",
  },
]

export default function LeaderboardPage() {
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
     

      {/* Main Content */}
      <main className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4 font-mono">Leaderboard</h1>
            <p className="text-xl text-muted-foreground">
              See how you stack up against the best Snake players worldwide
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card border-primary/20">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-primary">10,247</p>
                <p className="text-muted-foreground">Total Players</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-secondary/20">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 text-secondary mx-auto mb-2" />
                <p className="text-2xl font-bold text-secondary">2,450</p>
                <p className="text-muted-foreground">Highest Score</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-accent/20">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-accent">50M+</p>
                <p className="text-muted-foreground">Games Played</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Leaderboard */}
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-center text-2xl text-secondary">Top Players</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockLeaderboard.map((entry) => (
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
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className={`text-xs ${getLevelBadgeColor(entry.level)}`}>
                              {entry.level}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{entry.gamesPlayed} games</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{entry.score.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">points</p>
                      <p className="text-xs text-muted-foreground">{entry.lastPlayed}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center space-y-4">
                <p className="text-muted-foreground">Play now to see your name on the leaderboard!</p>
                <Link href="/play">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Play className="mr-2 h-4 w-4" />
                    Start Playing
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Achievement Badges */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-center text-secondary mb-8">Achievement Badges</h2>
            <div className="grid md:grid-cols-4 gap-4">
              <Card className="bg-card border-yellow-500/20 text-center">
                <CardContent className="p-4">
                  <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                  <p className="font-semibold text-yellow-500">Champion</p>
                  <p className="text-xs text-muted-foreground">Score 2000+</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-blue-500/20 text-center">
                <CardContent className="p-4">
                  <Medal className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <p className="font-semibold text-blue-500">Expert</p>
                  <p className="text-xs text-muted-foreground">Score 1500+</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-green-500/20 text-center">
                <CardContent className="p-4">
                  <Award className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="font-semibold text-green-500">Pro</p>
                  <p className="text-xs text-muted-foreground">Score 1000+</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-purple-500/20 text-center">
                <CardContent className="p-4">
                  <Users className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                  <p className="font-semibold text-purple-500">Veteran</p>
                  <p className="text-xs text-muted-foreground">100+ Games</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
