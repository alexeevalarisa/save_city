"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ShoppingBag, 
  Star, 
  Download, 
  AlertTriangle, 
  Check,
  CreditCard,
  Shield,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface AppMarketProps {
  onComplete: () => void
}

interface AppInfo {
  id: number
  name: string
  developer: string
  rating: number
  reviews: number
  isSafe: boolean
  warning?: string
}

const apps: AppInfo[] = [
  {
    id: 1,
    name: "Супер Игра 3000",
    developer: "Unknown Dev",
    rating: 2.1,
    reviews: 15,
    isSafe: false,
    warning: "Мало отзывов и низкий рейтинг. Неизвестный разработчик может быть опасен!",
  },
  {
    id: 2,
    name: "Учим Математику",
    developer: "EduSafe Games",
    rating: 4.8,
    reviews: 50000,
    isSafe: true,
  },
  {
    id: 3,
    name: "Бесплатные Монеты!!!",
    developer: "FreeCoins Ltd",
    rating: 1.5,
    reviews: 3,
    isSafe: false,
    warning: "Приложения с подозрительными названиями часто крадут данные!",
  },
]

export function AppMarket({ onComplete }: AppMarketProps) {
  const [showPopup, setShowPopup] = useState(false)
  const [selectedApp, setSelectedApp] = useState<AppInfo | null>(null)
  const [hasLearnedRules, setHasLearnedRules] = useState(false)
  const [correctChoices, setCorrectChoices] = useState(0)

  const handleAppClick = (app: AppInfo) => {
    setSelectedApp(app)
    setShowPopup(true)
  }

  const handleChoice = (wouldDownload: boolean) => {
    if (selectedApp) {
      const correctChoice = selectedApp.isSafe ? wouldDownload : !wouldDownload
      if (correctChoice) {
        setCorrectChoices(prev => prev + 1)
      }
    }
    setShowPopup(false)
    setSelectedApp(null)

    if (correctChoices + 1 >= 2) {
      setHasLearnedRules(true)
    }
  }

  const canComplete = hasLearnedRules

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          className="w-20 h-20 mx-auto mb-4 bg-purple-400 rounded-2xl flex items-center justify-center"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring" }}
        >
          <ShoppingBag className="w-10 h-10 text-white" />
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground">
          Магазин Приложений
        </h2>
        <p className="text-muted-foreground mt-2">
          Научись безопасно скачивать приложения
        </p>
      </div>

      {/* Safety Rules */}
      <motion.div
        className="bg-muted/50 rounded-2xl p-4 border-2 border-border"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-start gap-3">
          <Shield className="w-6 h-6 text-primary mt-0.5" />
          <div>
            <h3 className="font-bold text-foreground">Правила безопасной загрузки:</h3>
            <ul className="text-sm text-muted-foreground mt-2 space-y-1">
              <li>✓ Проверяй рейтинг (выше 4.0)</li>
              <li>✓ Смотри количество отзывов</li>
              <li>✓ Не привязывай карту к неизвестным играм</li>
              <li>✓ Читай отзывы других пользователей</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* App List */}
      <div className="space-y-3">
        <h3 className="font-bold text-foreground">Выбери приложение для скачивания:</h3>
        {apps.map((app, index) => (
          <motion.div
            key={app.id}
            className="bg-card rounded-2xl border-2 border-border p-4 cursor-pointer hover:border-primary transition-colors"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleAppClick(app)}
          >
            <div className="flex items-center gap-4">
              {/* App Icon */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                app.isSafe ? 'bg-success/20' : 'bg-destructive/20'
              }`}>
                <Download className={`w-7 h-7 ${
                  app.isSafe ? 'text-success' : 'text-destructive'
                }`} />
              </div>
              
              {/* App Info */}
              <div className="flex-1">
                <h4 className="font-bold text-foreground">{app.name}</h4>
                <p className="text-sm text-muted-foreground">{app.developer}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className={`w-4 h-4 ${
                      app.rating >= 4 ? 'text-coin-gold fill-coin-gold' : 'text-muted-foreground'
                    }`} />
                    <span className={`text-sm font-bold ${
                      app.rating >= 4 ? 'text-coin-gold' : 'text-muted-foreground'
                    }`}>
                      {app.rating}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({app.reviews.toLocaleString()} отзывов)
                  </span>
                </div>
              </div>

              {/* Warning indicator */}
              {!app.isSafe && (
                <AlertTriangle className="w-6 h-6 text-destructive" />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Progress */}
      <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
        <div className="flex items-center justify-between">
          <span className="font-bold text-foreground">Правильные выборы:</span>
          <span className={`font-bold ${correctChoices >= 2 ? 'text-success' : 'text-muted-foreground'}`}>
            {correctChoices}/2
          </span>
        </div>
      </div>

      {/* App Detail Popup */}
      <AnimatePresence>
        {showPopup && selectedApp && (
          <>
            <motion.div
              className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPopup(false)}
            />
            <motion.div
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50
                w-[90%] max-w-sm bg-card rounded-2xl p-6 shadow-xl border-4 border-border"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-foreground">{selectedApp.name}</h3>
                <p className="text-muted-foreground">{selectedApp.developer}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-6 h-6 ${
                      star <= Math.floor(selectedApp.rating)
                        ? 'text-coin-gold fill-coin-gold'
                        : 'text-muted'
                    }`}
                  />
                ))}
                <span className="font-bold text-foreground ml-2">{selectedApp.rating}</span>
              </div>

              {/* Warning if unsafe */}
              {!selectedApp.isSafe && (
                <div className="bg-destructive/20 border-2 border-destructive rounded-xl p-3 mb-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                    <p className="text-sm text-foreground">{selectedApp.warning}</p>
                  </div>
                </div>
              )}

              {/* Card Warning */}
              <div className="bg-muted rounded-xl p-3 mb-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Приложение просит привязать банковскую карту
                  </p>
                </div>
              </div>

              {/* Choice buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={() => handleChoice(false)}
                  className="flex-1 py-4 bg-destructive hover:bg-destructive/90 text-white rounded-xl"
                >
                  Не скачивать
                </Button>
                <Button
                  onClick={() => handleChoice(true)}
                  className="flex-1 py-4 bg-success hover:bg-success/90 text-white rounded-xl"
                >
                  Скачать
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Complete Button */}
      <Button
        onClick={onComplete}
        disabled={!canComplete}
        className={`w-full text-lg font-bold py-6 rounded-2xl transition-all ${
          canComplete 
            ? 'bg-success hover:bg-success/90 text-white' 
            : 'bg-muted text-muted-foreground cursor-not-allowed'
        }`}
      >
        {canComplete ? (
          <span className="flex items-center gap-2">
            <Check className="w-6 h-6" />
            Завершить задание!
          </span>
        ) : (
          'Сделай 2 правильных выбора'
        )}
      </Button>
    </div>
  )
}
