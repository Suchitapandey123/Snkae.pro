"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Play, Clock, Users, Trophy, ArrowRight } from "lucide-react"

// Custom Components
const GameCard = ({ game }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy": return "bg-green-500/20 text-green-400 border-green-500/30"
      case "Medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "Hard": return "bg-red-500/20 text-red-400 border-red-500/30"
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="h-48 bg-gradient-to-br from-blue-900/30 to-purple-900/30 flex items-center justify-center">
        <div className="text-4xl">🐍</div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white">{game.title}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(game.difficulty)}`}>
            {game.difficulty}
          </span>
        </div>
        
        <p className="text-gray-400 mb-6">{game.description}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            <span>{game.players} players</span>
          </div>
          <div className="flex items-center">
            <Trophy className="h-4 w-4 mr-1" />
            <span>Hi-Score: {game.highScore}</span>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Link href={`/games/${game.id}`} className="flex-1">
            <button className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all flex items-center justify-center">
              <Play className="h-4 w-4 mr-2" />
              Play Now
            </button>
          </Link>
          <Link href={`/games/${game.id}`}>
            <button className="py-2 px-4 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-all flex items-center">
              Details
              <ArrowRight className="h-4 w-4 ml-1" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function GamesPage() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch('data/games.json')
        const data = await response.json()
        setGames(data.games)
      } catch (error) {
        console.error('Error fetching games:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Loading games...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Game Modes</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose from various exciting game modes. Each offers a unique snake experience!
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {games.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </div>
  )
}