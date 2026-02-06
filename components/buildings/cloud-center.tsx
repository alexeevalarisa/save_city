"use client"

import React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Cloud,
  HardDrive,
  CheckCircle,
  XCircle,
  Smartphone,
  Laptop,
  Upload,
  Download,
  Shield,
  AlertTriangle,
  FolderSync
} from "lucide-react"

interface BackupItem {
  id: string
  name: string
  icon: React.ReactNode
  isSafe: boolean
  description: string
}

const backupItems: BackupItem[] = [
  {
    id: "photos",
    name: "Фотографии",
    icon: <Smartphone className="w-6 h-6" />,
    isSafe: true,
    description: "Фотографии важно хранить в облаке, чтобы не потерять при поломке телефона!",
  },
  {
    id: "homework",
    name: "Школьные проекты",
    icon: <Laptop className="w-6 h-6" />,
    isSafe: true,
    description: "Домашние задания и проекты нужно сохранять, чтобы не делать заново!",
  },
  {
    id: "password",
    name: "Пароли в текстовом файле",
    icon: <AlertTriangle className="w-6 h-6" />,
    isSafe: false,
    description: "Пароли нельзя хранить в обычном файле! Используй специальный менеджер паролей.",
  },
  {
    id: "games",
    name: "Сохранения игр",
    icon: <HardDrive className="w-6 h-6" />,
    isSafe: true,
    description: "Сохранения игр стоит бэкапить, чтобы не потерять прогресс!",
  },
  {
    id: "bankcard",
    name: "Фото банковской карты",
    icon: <AlertTriangle className="w-6 h-6" />,
    isSafe: false,
    description: "Никогда не храни фото банковских карт! Мошенники могут украсть твои деньги.",
  },
  {
    id: "documents",
    name: "Важные документы",
    icon: <FolderSync className="w-6 h-6" />,
    isSafe: true,
    description: "Документы важно хранить в защищённом облаке с шифрованием!",
  },
]

interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

const quizQuestions: QuizQuestion[] = [
  {
    question: "Что такое резервное копирование (бэкап)?",
    options: [
      "Удаление ненужных файлов",
      "Создание копий важных данных",
      "Установка антивируса",
    ],
    correctIndex: 1,
    explanation: "Бэкап — это создание копий данных, чтобы восстановить их в случае потери!",
  },
  {
    question: "Как часто нужно делать бэкапы?",
    options: [
      "Раз в год",
      "Регулярно, лучше автоматически",
      "Только когда вспомню",
    ],
    correctIndex: 1,
    explanation: "Регулярные автоматические бэкапы — лучший способ защитить данные!",
  },
  {
    question: "Где лучше всего хранить бэкапы?",
    options: [
      "Только на телефоне",
      "В нескольких местах: облако + внешний диск",
      "Только на флешке",
    ],
    correctIndex: 1,
    explanation: "Правило 3-2-1: 3 копии, на 2 разных носителях, 1 в облаке!",
  },
]

export function CloudCenter({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<"intro" | "sorting" | "quiz" | "complete">("intro")
  const [sortedItems, setSortedItems] = useState<Record<string, "safe" | "unsafe" | null>>({})
  const [currentQuiz, setCurrentQuiz] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [showQuizFeedback, setShowQuizFeedback] = useState(false)

  const handleSort = (itemId: string, choice: "safe" | "unsafe") => {
    setSortedItems(prev => ({ ...prev, [itemId]: choice }))
  }

  const sortingComplete = Object.keys(sortedItems).length === backupItems.length
  const sortingCorrect = backupItems.every(
    item => sortedItems[item.id] === (item.isSafe ? "safe" : "unsafe")
  )

  const handleQuizAnswer = (answerIndex: number) => {
    if (showQuizFeedback) return
    setQuizAnswers(prev => [...prev, answerIndex])
    setShowQuizFeedback(true)
  }

  const handleNextQuiz = () => {
    if (currentQuiz < quizQuestions.length - 1) {
      setCurrentQuiz(prev => prev + 1)
      setShowQuizFeedback(false)
    } else {
      setStage("complete")
    }
  }

  const quizCorrect = quizAnswers.filter(
    (answer, idx) => answer === quizQuestions[idx].correctIndex
  ).length

  // Intro Stage
  if (stage === "intro") {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <Cloud className="w-11 h-11 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Облачное Хранилище</h2>
          <p className="text-slate-500 mt-2">Учимся создавать резервные копии</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-100">
          <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5" /> Почему бэкапы важны?
          </h3>
          <ul className="space-y-2 text-blue-700 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              Телефон может сломаться или потеряться
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              Вирусы могут удалить твои файлы
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              Случайно можно удалить что-то важное
            </li>
          </ul>
        </div>

        <div className="flex justify-center gap-4">
          <motion.div 
            className="text-center"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-2">
              <Laptop className="w-8 h-8 text-slate-600" />
            </div>
            <span className="text-xs text-slate-500">Компьютер</span>
          </motion.div>
          
          <motion.div
            animate={{ x: [-5, 5, -5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Upload className="w-8 h-8 text-blue-400 mt-4" />
          </motion.div>
          
          <motion.div 
            className="text-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-2">
              <Cloud className="w-8 h-8 text-blue-500" />
            </div>
            <span className="text-xs text-slate-500">Облако</span>
          </motion.div>
          
          <motion.div
            animate={{ x: [5, -5, 5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Download className="w-8 h-8 text-blue-400 mt-4" />
          </motion.div>
          
          <motion.div 
            className="text-center"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center mb-2">
              <Smartphone className="w-8 h-8 text-slate-600" />
            </div>
            <span className="text-xs text-slate-500">Телефон</span>
          </motion.div>
        </div>

        <Button
          onClick={() => setStage("sorting")}
          className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-3 rounded-xl font-bold text-lg"
        >
          Начать обучение
        </Button>
      </div>
    )
  }

  // Sorting Stage
  if (stage === "sorting") {
    return (
      <div className="space-y-5">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Что стоит хранить в облаке?</h2>
          <p className="text-slate-500 text-sm mt-1">Распредели данные: безопасно или небезопасно</p>
        </div>

        <div className="space-y-3">
          {backupItems.map((item) => {
            const sorted = sortedItems[item.id]
            const isCorrect = sorted === (item.isSafe ? "safe" : "unsafe")
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border-2 transition-all ${
                  sorted
                    ? isCorrect
                      ? 'bg-green-50 border-green-300'
                      : 'bg-red-50 border-red-300'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      sorted
                        ? isCorrect ? 'bg-green-200' : 'bg-red-200'
                        : 'bg-blue-100'
                    }`}>
                      {item.icon}
                    </div>
                    <span className="font-medium text-slate-700">{item.name}</span>
                  </div>
                  
                  {!sorted ? (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSort(item.id, "safe")}
                        className="border-green-300 text-green-600 hover:bg-green-50"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" /> Да
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSort(item.id, "unsafe")}
                        className="border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <XCircle className="w-4 h-4 mr-1" /> Нет
                      </Button>
                    </div>
                  ) : (
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      isCorrect ? 'bg-green-200 text-green-700' : 'bg-red-200 text-red-700'
                    }`}>
                      {isCorrect ? 'Верно!' : 'Неверно'}
                    </div>
                  )}
                </div>
                
                {sorted && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className={`text-sm mt-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {item.description}
                  </motion.p>
                )}
              </motion.div>
            )
          })}
        </div>

        {sortingComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Button
              onClick={() => setStage("quiz")}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-3 rounded-xl font-bold"
            >
              Перейти к викторине
            </Button>
          </motion.div>
        )}
      </div>
    )
  }

  // Quiz Stage
  if (stage === "quiz") {
    const question = quizQuestions[currentQuiz]
    const currentAnswer = quizAnswers[currentQuiz]
    const isCorrect = currentAnswer === question.correctIndex

    return (
      <div className="space-y-5">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Викторина о бэкапах</h2>
          <p className="text-slate-500 text-sm mt-1">Вопрос {currentQuiz + 1} из {quizQuestions.length}</p>
        </div>

        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-400 to-cyan-400"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuiz + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuiz}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="font-medium text-blue-800">{question.question}</p>
            </div>

            <div className="space-y-2">
              {question.options.map((option, idx) => {
                const isSelected = currentAnswer === idx
                const isCorrectOption = idx === question.correctIndex
                
                return (
                  <motion.button
                    key={idx}
                    onClick={() => handleQuizAnswer(idx)}
                    disabled={showQuizFeedback}
                    className={`w-full p-4 rounded-xl text-left transition-all border-2 ${
                      showQuizFeedback && isCorrectOption
                        ? 'bg-green-50 border-green-400'
                        : showQuizFeedback && isSelected && !isCorrect
                          ? 'bg-red-50 border-red-400'
                          : 'bg-white border-slate-200 hover:border-blue-300'
                    }`}
                    whileHover={!showQuizFeedback ? { scale: 1.02 } : {}}
                    whileTap={!showQuizFeedback ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        showQuizFeedback && isCorrectOption
                          ? 'bg-green-400'
                          : showQuizFeedback && isSelected && !isCorrect
                            ? 'bg-red-400'
                            : 'bg-slate-200'
                      }`}>
                        {showQuizFeedback && isCorrectOption ? (
                          <CheckCircle className="w-4 h-4 text-white" />
                        ) : showQuizFeedback && isSelected && !isCorrect ? (
                          <XCircle className="w-4 h-4 text-white" />
                        ) : (
                          <span className="text-slate-500 font-bold text-sm">{idx + 1}</span>
                        )}
                      </div>
                      <span className="font-medium text-slate-700">{option}</span>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {showQuizFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl ${
                  isCorrect ? 'bg-green-100 border border-green-300' : 'bg-amber-100 border border-amber-300'
                }`}
              >
                <p className={`text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-amber-700'}`}>
                  {question.explanation}
                </p>
              </motion.div>
            )}

            {showQuizFeedback && (
              <Button
                onClick={handleNextQuiz}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-3 rounded-xl font-bold"
              >
                {currentQuiz < quizQuestions.length - 1 ? 'Следующий вопрос' : 'Завершить'}
              </Button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    )
  }

  // Complete Stage
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-6"
    >
      <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center mb-6 shadow-lg">
        <Cloud className="w-14 h-14 text-white" />
      </div>

      <h3 className="text-2xl font-bold text-slate-800 mb-2">Отличная работа!</h3>
      <p className="text-slate-600 mb-4">
        Правильных ответов: {quizCorrect} из {quizQuestions.length}
      </p>

      <div className="bg-blue-50 rounded-xl p-4 mb-6 text-left">
        <h4 className="font-bold text-blue-800 mb-2">Главные правила бэкапов:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Делай бэкапы регулярно и автоматически</li>
          <li>• Храни копии в разных местах</li>
          <li>• Не сохраняй пароли и данные карт в обычных файлах</li>
          <li>• Используй защищённые облачные сервисы</li>
        </ul>
      </div>

      <Button
        onClick={onComplete}
        className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 rounded-xl font-bold text-lg"
      >
        Получить награду!
      </Button>
    </motion.div>
  )
}
