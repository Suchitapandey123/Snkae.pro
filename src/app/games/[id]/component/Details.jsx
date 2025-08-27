"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Play, Clock, Users, Trophy, ArrowLeft, CheckCircle } from "lucide-react"

export default function GameDetailPage() {
  const params = useParams()
  const gameId = params.id
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await fetch('/data/games.json')
        const data = await response.json()
        const foundGame = data.games.find(g => g.id === parseInt(gameId))
        setGame(foundGame)
      } catch (error) {
        console.error('Error fetching game:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchGame()
  }, [gameId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Loading game details...</div>
      </div>
    )
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Game not found</div>
      </div>
    )
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy": return "bg-green-500/20 text-green-400 border-green-500/30"
      case "Medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "Hard": return "bg-red-500/20 text-red-400 border-red-500/30"
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/games" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-8 transition-colors">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Games
        </Link>

        {/* Game Header */}
        <div className="bg-gray-900 rounded-xl p-8 mb-8 border border-gray-800">
          <div className="flex flex-col md:flex-row md:items-start gap-8">
            <div className="flex-shrink-0 w-full md:w-64 h-48 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-lg flex items-center justify-center">
              <div className="text-5xl">🐍</div>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-white">{game.title}</h1>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(game.difficulty)}`}>
                  {game.difficulty}
                </span>
              </div>
              
              <p className="text-gray-400 text-lg mb-6">{game.description}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  <span>{game.players} players</span>
                </div>
                <div className="flex items-center">
                  <Trophy className="h-5 w-5 mr-2" />
                  <span>Hi-Score: {game.highScore}</span>
                </div>
              </div>
              
              <Link href={`/games/${game.id}`}>
                <button className="py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all flex items-center">
                  <Play className="h-5 w-5 mr-2" />
                  Play Now
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Features & Rules */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Features */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-bold text-white mb-4">Features</h2>
            <ul className="space-y-3">
              {game.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-gray-400">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rules */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-bold text-white mb-4">Game Rules</h2>
            <ul className="space-y-3">
              {game.rules.map((rule, index) => (
                <li key={index} className="flex items-start">
                  <div className="h-5 w-5 rounded-full bg-blue-500/20 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-blue-400 text-xs font-bold">{index + 1}</span>
                  </div>
                  <span className="text-gray-400">{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}