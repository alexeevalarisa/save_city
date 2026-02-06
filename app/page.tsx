"use client"

import { GameProvider } from "@/lib/game-context"
import { GameHeader } from "@/components/game-header"
import { CityMap } from "@/components/city-map"
import { BuildingModal } from "@/components/building-modal"

export default function SaveCityApp() {
  return (
    <GameProvider>
      <main className="min-h-screen flex flex-col overflow-hidden">
        <GameHeader />
        
        {/* City Map Area */}
        <div className="flex-1 pt-20">
          <CityMap />
        </div>
        
        {/* Building Modals */}
        <BuildingModal />
      </main>
    </GameProvider>
  )
}
