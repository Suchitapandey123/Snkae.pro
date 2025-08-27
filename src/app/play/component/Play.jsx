"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, RotateCcw, Home, Trophy, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

const GRID_SIZE = 20

export default function PlayPage() {
  const canvasRef = useRef(null)
  const [gameState, setGameState] = useState("IDLE")
  const [difficulty, setDifficulty] = useState("MEDIUM")
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [snake, setSnake] = useState([{ x: 10, y: 10 }])
  const [food, setFood] = useState({ x: 15, y: 15 })
  const [direction, setDirection] = useState("RIGHT")
  const [nextDirection, setNextDirection] = useState("RIGHT")
  const [canvasSize, setCanvasSize] = useState(400)

  const gameSpeed = {
    EASY: 150,
    MEDIUM: 100,
    HARD: 60,
  }

  // Handle responsive canvas size - make it larger on mobile
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        const isMobile = window.innerWidth < 768;
        // Make canvas much larger on mobile
        const maxSize = isMobile 
          ? Math.min(window.innerWidth * 0.95, 500) 
          : Math.min(window.innerWidth * 0.45, 500);
        setCanvasSize(maxSize > 300 ? maxSize : 300);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const generateFood = useCallback(() => {
    let newFood
    do {
      newFood = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) }
    } while (snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y))
    return newFood
  }, [snake])

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }])
    setFood(generateFood())
    setDirection("RIGHT")
    setNextDirection("RIGHT")
    setScore(0)
    setGameState("IDLE")
  }

  const startGame = () => {
    if (gameState === "IDLE" || gameState === "GAME_OVER") {
      resetGame()
    }
    setGameState("PLAYING")
  }

  const pauseGame = () => {
    setGameState(gameState === "PAUSED" ? "PLAYING" : "PAUSED")
  }

  const moveSnake = useCallback(() => {
    if (gameState !== "PLAYING") return

    setDirection(nextDirection)

    setSnake((currentSnake) => {
      const newSnake = [...currentSnake]
      const head = { ...newSnake[0] }

      switch (nextDirection) {
        case "UP":
          head.y -= 1
          break
        case "DOWN":
          head.y += 1
          break
        case "LEFT":
          head.x -= 1
          break
        case "RIGHT":
          head.x += 1
          break
      }

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameState("GAME_OVER")
        if (score > bestScore) setBestScore(score)
        return currentSnake
      }

      // Check self collision
      if (newSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameState("GAME_OVER")
        if (score > bestScore) setBestScore(score)
        return currentSnake
      }

      newSnake.unshift(head)

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore((prev) => prev + 10)
        setFood(generateFood())
      } else {
        newSnake.pop()
      }

      return newSnake
    })
  }, [gameState, nextDirection, food, score, bestScore, generateFood])

  const handleKeyPress = useCallback(
    (e) => {
      if (gameState !== "PLAYING" && gameState !== "PAUSED") return

      switch (e.key) {
        case "ArrowUp":
          if (direction !== "DOWN") setNextDirection("UP")
          break
        case "ArrowDown":
          if (direction !== "UP") setNextDirection("DOWN")
          break
        case "ArrowLeft":
          if (direction !== "RIGHT") setNextDirection("LEFT")
          break
        case "ArrowRight":
          if (direction !== "LEFT") setNextDirection("RIGHT")
          break
        case " ":
        case "p":
        case "P":
          e.preventDefault()
          pauseGame()
          break
      }
    },
    [gameState, direction],
  )

  // Mobile touch controls
  const handleSwipe = useCallback((dir) => {
    if (gameState !== "PLAYING") return
    
    switch (dir) {
      case "UP":
        if (direction !== "DOWN") setNextDirection("UP")
        break
      case "DOWN":
        if (direction !== "UP") setNextDirection("DOWN")
        break
      case "LEFT":
        if (direction !== "RIGHT") setNextDirection("LEFT")
        break
      case "RIGHT":
        if (direction !== "LEFT") setNextDirection("RIGHT")
        break
    }
  }, [gameState, direction])

  const drawGame = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const cellSize = canvasSize / GRID_SIZE

    // Clear canvas
    ctx.fillStyle = "#0a0a0a"
    ctx.fillRect(0, 0, canvasSize, canvasSize)

    // Draw grid
    ctx.strokeStyle = "#1a1a1a"
    ctx.lineWidth = 1
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath()
      ctx.moveTo(i * cellSize, 0)
      ctx.lineTo(i * cellSize, canvasSize)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(0, i * cellSize)
      ctx.lineTo(canvasSize, i * cellSize)
      ctx.stroke()
    }

    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#10b981" : "#15803d"
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2)

      if (index === 0) {
        ctx.shadowColor = "#10b981"
        ctx.shadowBlur = 10
        ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2)
        ctx.shadowBlur = 0
      }
    })

    // Draw food
    ctx.fillStyle = "#ff4d4f"
    ctx.shadowColor = "#ff4d4f"
    ctx.shadowBlur = 8
    ctx.fillRect(food.x * cellSize + 2, food.y * cellSize + 2, cellSize - 4, cellSize - 4)
    ctx.shadowBlur = 0
  }, [snake, food, canvasSize])

  useEffect(() => {
    drawGame()
  }, [drawGame])

  useEffect(() => {
    const gameInterval = setInterval(moveSnake, gameSpeed[difficulty])
    return () => clearInterval(gameInterval)
  }, [moveSnake, difficulty])

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [handleKeyPress])

  // Improved touch handling for mobile
  const touchStartRef = useRef({ x: 0, y: 0 })
  const touchEndRef = useRef({ x: 0, y: 0 })

  const handleTouchStart = (e) => {
    // Prevent default to avoid scrolling and other browser behaviors
    e.preventDefault()
    const touch = e.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
    touchEndRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchMove = (e) => {
    // Prevent default to avoid scrolling
    e.preventDefault()
    const touch = e.touches[0]
    touchEndRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e) => {
    // Prevent buttons from triggering click events when swiping on canvas
    if (e.cancelable) e.preventDefault()
    
    const diffX = touchEndRef.current.x - touchStartRef.current.x
    const diffY = touchEndRef.current.y - touchStartRef.current.y
    
    // Minimum swipe distance (reduced for better sensitivity)
    if (Math.max(Math.abs(diffX), Math.abs(diffY)) < 15) {
      // If it's a tap, handle pause/resume
      if (gameState === "PLAYING") {
        pauseGame()
      } else if (gameState === "PAUSED") {
        setGameState("PLAYING")
      }
      return
    }
    
    if (Math.abs(diffX) > Math.abs(diffY)) {
      // Horizontal swipe
      if (diffX > 0) {
        handleSwipe("RIGHT")
      } else {
        handleSwipe("LEFT")
      }
    } else {
      // Vertical swipe
      if (diffY > 0) {
        handleSwipe("DOWN")
      } else {
        handleSwipe("UP")
      }
    }
  }

  // Prevent default touch behavior on control buttons to avoid conflicts
  const preventTouchDefault = (e) => {
    if (e.cancelable) e.preventDefault()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      {/* Header */}
     

      {/* Main Game Content */}
      <main className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-green-400 mb-2 font-mono">Play Snake</h2>
            <p className="text-lg text-slate-300">
              Use arrow keys or swipe to control the snake. Eat the red food to grow!
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Game Canvas - Make it take full width on mobile */}
            <div className="w-full lg:w-1/2">
              <Card className="bg-slate-800 border-slate-700 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-green-400">Game Board</CardTitle>
                    <Badge variant="outline" className="text-yellow-400 border-yellow-400">
                      {difficulty}
                    </Badge>
                  </div>


                </CardHeader>
                <CardContent className="flex flex-col items-center">
                  <div className="relative w-full flex justify-center">
                    <canvas
                      ref={canvasRef}
                      width={canvasSize}
                      height={canvasSize}
                      className="border border-slate-600 rounded-lg bg-slate-900 shadow-inner touch-none"
                      onTouchStart={handleTouchStart}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      style={{ touchAction: "none", maxWidth: "100%" }}
                    />
                    
                    {/* Start/Pause Overlay */}
                    {(gameState === "IDLE" || gameState === "PAUSED" || gameState === "GAME_OVER") && (
                      <div className="absolute inset-0 bg-slate-900/80 flex flex-col items-center justify-center rounded-lg">
                        {gameState === "IDLE" && (
                          <>
                            <Button 
                              onClick={startGame} 
                              className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-lg mb-4"
                              size="lg"
                              onTouchStart={preventTouchDefault}
                            >
                              <Play className="mr-2 h-6 w-6" />
                              Start Game
                            </Button>
                            <p className="text-slate-300 text-sm mt-2">Press Start to begin playing</p>
                          </>
                        )}
                        
                        {gameState === "PAUSED" && (
                          <>
                            <Button 
                              onClick={pauseGame} 
                              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 text-lg mb-4"
                              size="lg"
                              onTouchStart={preventTouchDefault}
                            >
                              <Play className="mr-2 h-6 w-6" />
                              Resume Game
                            </Button>
                            <p className="text-slate-300 text-sm mt-2">Game Paused</p>
                          </>
                        )}
                        
                        {gameState === "GAME_OVER" && (
                          <>
                            <div className="text-center mb-4">
                              <p className="text-red-400 font-bold text-xl">Game Over!</p>
                              <p className="text-slate-300">Final Score: {score}</p>
                            </div>
                            <Button 
                              onClick={startGame} 
                              className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-lg"
                              size="lg"
                              onTouchStart={preventTouchDefault}
                            >
                              <Play className="mr-2 h-6 w-6" />
                              Play Again
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="flex gap-3 mt-4 w-full justify-center">
                    <Button 
                      onClick={pauseGame} 
                      variant="outline" 
                      className="border-slate-600 text-white hover:bg-slate-700"
                      disabled={gameState === "IDLE" || gameState === "GAME_OVER"}
                      onTouchStart={preventTouchDefault}
                    >
                      <Pause className="h-4 w-4" />
                    </Button>
                    
                    <Button 
                      onClick={resetGame} 
                      variant="outline" 
                      className="border-slate-600 text-white hover:bg-slate-700"
                      onTouchStart={preventTouchDefault}
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Mobile Controls - Only show on touch devices */}
              <div className="lg:hidden mt-6">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-slate-200">Touch Controls</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center space-y-4">
                      <Button 
                        variant="outline" 
                        className="w-16 h-16 rounded-full border-slate-600 text-white hover:bg-slate-700"
                        onClick={() => handleSwipe("UP")}
                        onTouchStart={preventTouchDefault}
                      >
                        <ArrowUp className="h-6 w-6" />
                      </Button>
                      <div className="flex space-x-4">
                        <Button 
                          variant="outline" 
                          className="w-16 h-16 rounded-full border-slate-600 text-white hover:bg-slate-700"
                          onClick={() => handleSwipe("LEFT")}
                          onTouchStart={preventTouchDefault}
                        >
                          <ArrowLeft className="h-6 w-6" />
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-16 h-16 rounded-full border-slate-600 text-white hover:bg-slate-700"
                          onClick={() => handleSwipe("DOWN")}
                          onTouchStart={preventTouchDefault}
                        >
                          <ArrowDown className="h-6 w-6" />
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-16 h-16 rounded-full border-slate-600 text-white hover:bg-slate-700"
                          onClick={() => handleSwipe("RIGHT")}
                          onTouchStart={preventTouchDefault}
                        >
                          <ArrowRight className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Game Controls - Stack below canvas on mobile */}
            <div className="w-full lg:w-1/2 space-y-6 mt-8 lg:mt-0">
              {/* Score Display */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-green-400">Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-700/50 p-4 rounded-lg text-center">
                      <p className="text-3xl font-bold text-white">{score}</p>
                      <p className="text-sm text-slate-300">Current</p>
                    </div>
                    <div className="bg-slate-700/50 p-4 rounded-lg text-center">
                      <p className="text-3xl font-bold text-yellow-400">{bestScore}</p>
                      <p className="text-sm text-slate-300">Best</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Difficulty Selection */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-slate-200">Difficulty</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {["EASY", "MEDIUM", "HARD"].map((diff) => (
                      <Button
                        key={diff}
                        variant={difficulty === diff ? "default" : "outline"}
                        size="sm"
                        onClick={() => setDifficulty(diff)}
                        disabled={gameState === "PLAYING"}
                        className={
                          difficulty === diff 
                            ? "bg-green-600 text-white hover:bg-green-700" 
                            : "border-slate-600 text-white hover:bg-slate-700"
                        }
                        onTouchStart={preventTouchDefault}
                      >
                        {diff}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>


              {/* Game Instructions */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-slate-200">How to Play</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-start">
                    <div className="bg-green-500/20 p-1 rounded mr-3">
                      <ArrowUp className="h-4 w-4 text-green-400" />
                    </div>
                    <p className="text-slate-300">Use arrow keys to move the snake</p>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500/20 p-1 rounded mr-3">
                      <Pause className="h-4 w-4 text-blue-400" />
                    </div>
                    <p className="text-slate-300">Press Spacebar or P to pause/resume</p>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-purple-500/20 p-1 rounded mr-3">
                      <div className="h-4 w-4 rounded-full bg-red-500"></div>
                    </div>
                    <p className="text-slate-300">Eat the red food to grow and score points</p>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-red-500/20 p-1 rounded mr-3">
                      <div className="h-4 w-4 text-red-400">X</div>
                    </div>
                    <p className="text-slate-300">Avoid hitting walls and yourself</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}



