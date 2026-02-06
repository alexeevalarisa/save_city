"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Fish, AlertTriangle, Check, X, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PhishingLakeProps {
  onComplete: () => void
}

interface Message {
  id: number
  text: string
  sender: string
  isFake: boolean
  explanation: string
}

const messages: Message[] = [
  {
    id: 1,
    text: "Поздравляем! Вы выиграли iPhone 15! Перейдите по ссылке, чтобы забрать приз!",
    sender: "Неизвестный номер",
    isFake: true,
    explanation: "Это мошенничество! Настоящие призы не приходят от незнакомцев.",
  },
  {
    id: 2,
    text: "Привет! Не забудь купить хлеб по дороге домой. Люблю тебя!",
    sender: "Мама",
    isFake: false,
    explanation: "Это настоящее сообщение от мамы. Она знает, что попросить!",
  },
  {
    id: 3,
    text: "Ваш аккаунт заблокирован! Срочно введите пароль на этом сайте: bank-security.xyz",
    sender: "Банк (не официальный)",
    isFake: true,
    explanation: "Банки НИКОГДА не просят пароль через SMS или ссылки!",
  },
]

export function PhishingLake({ onComplete }: PhishingLakeProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const currentMessage = messages[currentIndex]
  const isFinished = currentIndex >= messages.length

  const handleAnswer = (userSaidFake: boolean) => {
    const correct = userSaidFake === currentMessage.isFake
    setIsCorrect(correct)
    setShowResult(true)
    setAnswers([...answers, correct])
  }

  const handleNext = () => {
    setShowResult(false)
    setIsCorrect(null)
    if (currentIndex + 1 >= messages.length) {
      setTimeout(onComplete, 500)
    } else {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const correctCount = answers.filter(Boolean).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          className="w-20 h-20 mx-auto mb-4 bg-sky-400 rounded-2xl flex items-center justify-center"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring" }}
        >
          <Fish className="w-10 h-10 text-white" />
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground">
          Озеро Правды
        </h2>
        <p className="text-muted-foreground mt-2">
          Найди фальшивые сообщения!
        </p>
      </div>

      {/* Progress */}
      <div className="flex justify-center gap-2">
        {messages.map((_, index) => (
          <motion.div
            key={index}
            className={`w-4 h-4 rounded-full ${
              index < currentIndex
                ? answers[index]
                  ? 'bg-success'
                  : 'bg-destructive'
                : index === currentIndex
                ? 'bg-primary'
                : 'bg-muted'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
          />
        ))}
      </div>

      {/* Message Card */}
      {!isFinished && (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMessage.id}
            className="bg-card rounded-2xl border-4 border-border shadow-lg overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            {/* Message Header */}
            <div className="bg-muted px-4 py-3 border-b-2 border-border flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <div className="font-bold text-foreground">{currentMessage.sender}</div>
                <div className="text-xs text-muted-foreground">Новое сообщение</div>
              </div>
            </div>

            {/* Message Content */}
            <div className="p-4">
              <p className="text-lg text-foreground leading-relaxed">
                {currentMessage.text}
              </p>
            </div>

            {/* Answer Section */}
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  className="p-4 bg-muted/50 border-t-2 border-border"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-center font-bold text-foreground mb-4">
                    Это сообщение настоящее или фальшивое?
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleAnswer(false)}
                      className="flex-1 py-6 text-lg font-bold bg-success hover:bg-success/90 text-white rounded-xl"
                    >
                      <Check className="w-6 h-6 mr-2" />
                      Настоящее
                    </Button>
                    <Button
                      onClick={() => handleAnswer(true)}
                      className="flex-1 py-6 text-lg font-bold bg-destructive hover:bg-destructive/90 text-white rounded-xl"
                    >
                      <AlertTriangle className="w-6 h-6 mr-2" />
                      Фальшивое
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className={`p-4 border-t-4 ${
                    isCorrect ? 'bg-success/20 border-success' : 'bg-destructive/20 border-destructive'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isCorrect ? 'bg-success' : 'bg-destructive'
                    }`}>
                      {isCorrect ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <X className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-bold ${isCorrect ? 'text-success' : 'text-destructive'}`}>
                        {isCorrect ? 'Правильно!' : 'Неправильно!'}
                      </h4>
                      <p className="text-foreground mt-1">
                        {currentMessage.explanation}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleNext}
                    className="w-full mt-4 py-4 font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
                  >
                    {currentIndex + 1 >= messages.length ? 'Завершить' : 'Следующее сообщение'}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Completion Summary */}
      {isFinished && (
        <motion.div
          className="text-center bg-success/20 rounded-2xl p-6 border-2 border-success"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
        >
          <Check className="w-16 h-16 mx-auto text-success mb-4" />
          <h3 className="text-xl font-bold text-foreground">
            Задание выполнено!
          </h3>
          <p className="text-muted-foreground mt-2">
            Правильных ответов: {correctCount}/{messages.length}
          </p>
        </motion.div>
      )}
    </div>
  )
}
