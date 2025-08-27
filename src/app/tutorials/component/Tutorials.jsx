"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Zap, Target, Brain, Home, Play } from "lucide-react"
import Link from "next/link"

const tutorials = [
  {
    id: "basics",
    title: "Snake Basics",
    description: "Learn the fundamental controls and rules of the classic Snake game.",
    difficulty: "Beginner",
    icon: <BookOpen className="h-6 w-6" />,
    tips: [
      "Use arrow keys to control direction",
      "Eat red food to grow longer",
      "Avoid hitting walls or yourself",
      "Plan your moves ahead of time",
    ],
  },
  {
    id: "speed-strategies",
    title: "Speed Strategies",
    description: "Master advanced techniques to achieve higher scores in faster gameplay.",
    difficulty: "Intermediate",
    icon: <Zap className="h-6 w-6" />,
    tips: [
      "Create spirals to buy time",
      "Use the edges effectively",
      "Practice quick direction changes",
      "Learn to predict food placement",
    ],
  },
  {
    id: "precision-control",
    title: "Precision Control",
    description: "Develop pixel-perfect control for navigating tight spaces.",
    difficulty: "Advanced",
    icon: <Target className="h-6 w-6" />,
    tips: [
      "Master the timing of turns",
      "Use wall-hugging techniques",
      "Practice corner navigation",
      "Develop muscle memory",
    ],
  },
  {
    id: "mental-strategies",
    title: "Mental Game",
    description: "Psychological strategies for maintaining focus during long games.",
    difficulty: "Intermediate",
    icon: <Brain className="h-6 w-6" />,
    tips: [
      "Stay calm under pressure",
      "Develop pattern recognition",
      "Practice breathing techniques",
      "Set incremental goals",
    ],
  },
]

export default function TutorialsPage() {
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      

      {/* Main Content */}
      <main className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4 font-mono">Tutorials & Guides</h1>
            <p className="text-xl text-muted-foreground">
              Master the art of Snake with our comprehensive strategy guides
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {tutorials.map((tutorial) => (
              <Card
                key={tutorial.id}
                className="bg-card border-primary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-primary/20 text-primary group-hover:bg-secondary/20 group-hover:text-secondary transition-colors">
                        {tutorial.icon}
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
                      {tutorial.tips.map((tip, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  >
                    Read Full Guide
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
              <CardContent className="py-8">
                <h3 className="text-2xl font-bold text-primary mb-4">Pro Tip</h3>
                <p className="text-lg text-foreground mb-4">
                  The key to mastering Snake is patience and planning. Always think two moves ahead!
                </p>
                <Link href="/play">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Start Practicing</Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Additional Strategy Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-secondary mb-8">Advanced Strategies</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-card border-accent/20">
                <CardHeader>
                  <CardTitle className="text-accent">Wall Riding</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Use the walls as guides to maintain consistent movement patterns and avoid accidental collisions.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Stay close to edges when possible</li>
                    <li>• Use corners for direction changes</li>
                    <li>• Practice parallel wall movement</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card border-accent/20">
                <CardHeader>
                  <CardTitle className="text-accent">Spiral Technique</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Create spiral patterns to maximize space usage and buy time when the snake gets longer.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Start from the center outward</li>
                    <li>• Maintain consistent spacing</li>
                    <li>• Plan escape routes</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card border-accent/20">
                <CardHeader>
                  <CardTitle className="text-accent">Food Prediction</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Anticipate food placement patterns to optimize your path and minimize risky movements.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Observe placement patterns</li>
                    <li>• Position for optimal access</li>
                    <li>• Avoid trap situations</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
