"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type BuildingId = "password" | "phishing" | "bank" | "appstore" | "cloud"

interface GameState {
  coins: number
  completedBuildings: BuildingId[]
  currentBuilding: BuildingId | null
}

interface GameContextType extends GameState {
  openBuilding: (id: BuildingId) => void
  closeBuilding: () => void
  completeBuilding: (id: BuildingId) => void
  isCompleted: (id: BuildingId) => boolean
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>({
    coins: 0,
    completedBuildings: [],
    currentBuilding: null,
  })

  const openBuilding = useCallback((id: BuildingId) => {
    setState(prev => ({ ...prev, currentBuilding: id }))
  }, [])

  const closeBuilding = useCallback(() => {
    setState(prev => ({ ...prev, currentBuilding: null }))
  }, [])

  const completeBuilding = useCallback((id: BuildingId) => {
    setState(prev => {
      if (prev.completedBuildings.includes(id)) return prev
      return {
        ...prev,
        coins: prev.coins + 10,
        completedBuildings: [...prev.completedBuildings, id],
      }
    })
  }, [])

  const isCompleted = useCallback((id: BuildingId) => {
    return state.completedBuildings.includes(id)
  }, [state.completedBuildings])

  return (
    <GameContext.Provider
      value={{
        ...state,
        openBuilding,
        closeBuilding,
        completeBuilding,
        isCompleted,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error("useGame must be used within a GameProvider")
  }
  return context
}
