"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Check, X, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AntivirusHQProps {
  onComplete: () => void
}

interface Question {
  id: number
  text: string
  options: string[]
  correctIndex: number
  explanation: string
}

const questions: Question[] = [
  {
    id: 1,
    text: "Незнакомец в интернете спрашивает твой домашний адрес. Что делать?",
    options: [
      "Рассказать адрес",
      "Заблокировать и рассказать родителям",
      "Игнорировать",
    ],
    correctIndex: 1,
    explanation: "Правильно! Никогда не сообщай личную информацию незнакомцам. Расскажи родителям о таких сообщениях.",
  },
  {
    id: 2,
    text: "Тебе пришло письмо: 'Вы выиграли 1 000 000 рублей! Нажмите ссылку'. Что делать?",
    options: [
      "Нажать на ссылку",
      "Переслать друзьям",
      "Удалить письмо, это мошенники",
    ],
    correctIndex: 2,
    explanation: "Отлично! Такие письма — это мошенничество (фишинг). Никогда не переходи по подозрительным ссылкам!",
  },
  {
    id: 3,
    text: "Друг просит твой пароль, чтобы 'помочь' в игре. Что делать?",
    options: [
      "Дать пароль — это же друг!",
      "Вежливо отказать",
      "Дать старый пароль",
    ],
    correctIndex: 1,
    explanation: "Верно! Пароль — это твой секрет. Не давай его никому, даже друзьям!",
  },
]

export function AntivirusHQ({ onComplete }: AntivirusHQProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const currentQuestion = questions[currentIndex]
  const isCorrect = selectedAnswer === currentQuestion?.correctIndex

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index)
    setShowResult(true)
    if (index === currentQuestion.correctIndex) {
      setCorrectAnswers(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true)
      setTimeout(onComplete, 1000)
    } else {
      setCurrentIndex(currentIndex + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          className="w-20 h-20 mx-auto mb-4 bg-emerald-400 rounded-2xl flex items-center justify-center"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring" }}
        >
          <Shield className="w-10 h-10 text-white" />
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground">
          Щит-Сити
        </h2>
        <p className="text-muted-foreground mt-2">
          Проверь свои знания по кибербезопасности!
        </p>
      </div>

      {/* Progress */}
      <div className="flex justify-center gap-2">
        {questions.map((_, index) => (
          <motion.div
            key={index}
            className={`w-8 h-2 rounded-full ${
              index < currentIndex
                ? 'bg-success'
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

      {!isFinished ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            {/* Question */}
            <div className="bg-card rounded-2xl border-4 border-border p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
                  <HelpCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <p className="text-lg font-bold text-foreground leading-relaxed">
                  {currentQuestion.text}
                </p>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                let buttonStyle = "bg-card border-border hover:border-primary text-foreground"
                
                if (showResult) {
                  if (index === currentQuestion.correctIndex) {
                    buttonStyle = "bg-success/20 border-success text-foreground"
                  } else if (index === selectedAnswer && !isCorrect) {
                    buttonStyle = "bg-destructive/20 border-destructive text-foreground"
                  } else {
                    buttonStyle = "bg-muted border-border text-muted-foreground"
                  }
                }

                return (
                  <motion.button
                    key={index}
                    className={`w-full p-4 rounded-xl border-3 text-left font-medium transition-all
                      ${buttonStyle} ${!showResult ? 'cursor-pointer' : 'cursor-default'}`}
                    onClick={() => !showResult && handleAnswer(index)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={!showResult ? { scale: 1.02 } : {}}
                    whileTap={!showResult ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2
                        ${showResult && index === currentQuestion.correctIndex 
                          ? 'bg-success border-success' 
                          : showResult && index === selectedAnswer && !isCorrect
                          ? 'bg-destructive border-destructive'
                          : 'border-border'}`}
                      >
                        {showResult && index === currentQuestion.correctIndex && (
                          <Check className="w-5 h-5 text-white" />
                        )}
                        {showResult && index === selectedAnswer && !isCorrect && (
                          <X className="w-5 h-5 text-white" />
                        )}
                        {!showResult && (
                          <span className="text-sm font-bold text-muted-foreground">
                            {String.fromCharCode(65 + index)}
                          </span>
                        )}
                      </div>
                      <span>{option}</span>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Result Explanation */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  className={`p-4 rounded-2xl border-2 ${
                    isCorrect 
                      ? 'bg-success/20 border-success' 
                      : 'bg-destructive/20 border-destructive'
                  }`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isCorrect ? 'bg-success' : 'bg-destructive'
                    }`}>
                      {isCorrect ? (
                        <Check className="w-5 h-5 text-white" />
                      ) : (
                        <X className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div>
                      <h4 className={`font-bold ${isCorrect ? 'text-success' : 'text-destructive'}`}>
                        {isCorrect ? 'Молодец!' : 'Неверно!'}
                      </h4>
                      <p className="text-foreground text-sm mt-1">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Next Button */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Button
                  onClick={handleNext}
                  className="w-full text-lg font-bold py-6 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {currentIndex + 1 >= questions.length ? 'Завершить викторину' : 'Следующий вопрос'}
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div
          className="text-center bg-success/20 rounded-2xl p-6 border-2 border-success"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
        >
          <Shield className="w-16 h-16 mx-auto text-success mb-4" />
          <h3 className="text-2xl font-bold text-foreground">
            Викторина завершена!
          </h3>
          <p className="text-muted-foreground mt-2 text-lg">
            Правильных ответов: {correctAnswers}/{questions.length}
          </p>
          <p className="text-success font-bold mt-2">
            Ты — настоящий киберзащитник!
          </p>
        </motion.div>
      )}
    </div>
  )
}
