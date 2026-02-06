"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Home, Lock, Eye, EyeOff, Check, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface PasswordHouseProps {
  onComplete: () => void
}

function calculatePasswordStrength(password: string): {
  score: number
  label: string
  color: string
  tips: string[]
} {
  let score = 0
  const tips: string[] = []

  if (password.length >= 8) {
    score += 25
  } else {
    tips.push("Добавь больше символов (минимум 8)")
  }

  if (/[A-ZА-Я]/.test(password) && /[a-zа-я]/.test(password)) {
    score += 25
  } else {
    tips.push("Используй большие и маленькие буквы")
  }

  if (/[0-9]/.test(password)) {
    score += 25
  } else {
    tips.push("Добавь цифры")
  }

  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    score += 25
  } else {
    tips.push("Добавь специальные символы (!@#$%)")
  }

  let label: string
  let color: string

  if (score <= 25) {
    label = "Слишком простой!"
    color = "bg-destructive"
  } else if (score <= 50) {
    label = "Так себе..."
    color = "bg-amber-500"
  } else if (score <= 75) {
    label = "Хороший пароль!"
    color = "bg-sky-500"
  } else {
    label = "СУПЕР НАДЁЖНЫЙ!"
    color = "bg-success"
  }

  return { score, label, color, tips }
}

export function PasswordHouse({ onComplete }: PasswordHouseProps) {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [strength, setStrength] = useState(calculatePasswordStrength(""))
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    setStrength(calculatePasswordStrength(password))
  }, [password])

  const handleComplete = () => {
    setIsCompleted(true)
    setTimeout(() => {
      onComplete()
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          className="w-20 h-20 mx-auto mb-4 bg-rose-400 rounded-2xl flex items-center justify-center"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring" }}
        >
          <Home className="w-10 h-10 text-white" />
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground">
          Дом Паролей
        </h2>
        <p className="text-muted-foreground mt-2">
          Научись создавать надёжные пароли!
        </p>
      </div>

      {/* Instructions */}
      <motion.div
        className="bg-muted/50 rounded-2xl p-4 border-2 border-border"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-start gap-3">
          <Lock className="w-6 h-6 text-primary mt-0.5" />
          <div>
            <h3 className="font-bold text-foreground">Как создать супер-пароль?</h3>
            <ul className="text-sm text-muted-foreground mt-2 space-y-1">
              <li>✓ Минимум 8 символов</li>
              <li>✓ Большие и маленькие буквы</li>
              <li>✓ Цифры</li>
              <li>✓ Специальные символы (!@#$%)</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Password Input */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Придумай пароль..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="text-lg py-6 pr-12 rounded-xl border-2 border-border focus:border-primary bg-card text-foreground"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
          </button>
        </div>

        {/* Strength Meter */}
        {password && (
          <motion.div
            className="space-y-2"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            {/* Progress Bar */}
            <div className="h-4 bg-muted rounded-full overflow-hidden border border-border">
              <motion.div
                className={`h-full ${strength.color} rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${strength.score}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            
            {/* Label */}
            <div className="flex items-center justify-between">
              <span className={`font-bold ${
                strength.score <= 25 ? 'text-destructive' :
                strength.score <= 50 ? 'text-amber-600' :
                strength.score <= 75 ? 'text-sky-600' :
                'text-success'
              }`}>
                {strength.label}
              </span>
              <span className="text-sm text-muted-foreground">
                {strength.score}%
              </span>
            </div>

            {/* Tips */}
            {strength.tips.length > 0 && (
              <div className="space-y-1">
                {strength.tips.map((tip, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <X className="w-4 h-4 text-destructive" />
                    {tip}
                  </motion.div>
                ))}
              </div>
            )}

            {/* All checks passed */}
            {strength.score === 100 && (
              <motion.div
                className="flex items-center gap-2 text-success font-bold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                <Sparkles className="w-5 h-5" />
                Отличный пароль! Никто его не угадает!
              </motion.div>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Complete Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Button
          onClick={handleComplete}
          disabled={strength.score < 100 || isCompleted}
          className={`w-full text-lg font-bold py-6 rounded-2xl transition-all
            ${strength.score === 100 
              ? 'bg-success hover:bg-success/90 text-white' 
              : 'bg-muted text-muted-foreground cursor-not-allowed'}`}
        >
          {isCompleted ? (
            <span className="flex items-center gap-2">
              <Check className="w-6 h-6" />
              Отлично!
            </span>
          ) : strength.score === 100 ? (
            "Завершить задание!"
          ) : (
            "Создай надёжный пароль"
          )}
        </Button>
      </motion.div>
    </div>
  )
}
