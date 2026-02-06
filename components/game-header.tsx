"use client"

import { Coins } from "lucide-react"
import { motion } from "framer-motion"

export function GameHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div 
        className="mx-2 mt-2 md:mx-4 md:mt-3 rounded-2xl border border-white/30 shadow-2xl bg-white/90 backdrop-blur-xl"
      >
        <div className="px-4 py-3 md:px-6 md:py-4">
          <div className="flex items-center justify-center">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <div 
                className="w-11 h-11 md:w-14 md:h-14 rounded-xl flex items-center justify-center shadow-lg bg-amber-400"
              >
                <Coins className="w-6 h-6 md:w-8 md:h-8 text-amber-900" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
                  SaveCity
                </span>
                <span className="text-xs text-slate-500 font-medium hidden sm:block">
                  Город безопасности
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  )
}
