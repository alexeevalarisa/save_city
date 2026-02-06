"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  MessageCircle, 
  ThumbsUp, 
  ThumbsDown, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Heart,
  Share2,
  UserX
} from "lucide-react"

interface Scenario {
  id: number
  situation: string
  options: {
    text: string
    isCorrect: boolean
    feedback: string
  }[]
}

const scenarios: Scenario[] = [
  {
    id: 1,
    situation: "Кто-то в комментариях написал обидное сообщение о твоей фотографии. Что ты сделаешь?",
    options: [
      {
        text: "Напишу ему ещё более обидный ответ",
        isCorrect: false,
        feedback: "Это только усилит конфликт и может привести к ещё большим проблемам.",
      },
      {
        text: "Заблокирую пользователя и расскажу взрослому",
        isCorrect: true,
        feedback: "Правильно! Не нужно отвечать на грубость. Лучше заблокировать и попросить помощи у взрослых.",
      },
      {
        text: "Удалю свою страницу навсегда",
        isCorrect: false,
        feedback: "Не стоит лишать себя соцсетей из-за одного грубияна. Есть способы защитить себя!",
      },
    ],
  },
  {
    id: 2,
    situation: "Незнакомец просит тебя прислать фотографию или адрес. Как поступишь?",
    options: [
      {
        text: "Пришлю, если он кажется добрым",
        isCorrect: false,
        feedback: "В интернете легко притворяться кем угодно. Никогда не делись личной информацией с незнакомцами!",
      },
      {
        text: "Откажу и заблокирую этого человека",
        isCorrect: true,
        feedback: "Отлично! Личную информацию нельзя давать незнакомцам. Это главное правило безопасности!",
      },
      {
        text: "Спрошу зачем ему это нужно",
        isCorrect: false,
        feedback: "Даже если он придумает причину, делиться личными данными с незнакомцами опасно!",
      },
    ],
  },
  {
    id: 3,
    situation: "Ты хочешь выложить фото с друзьями на вечеринке. Что важно сделать?",
    options: [
      {
        text: "Спросить разрешение у всех, кто на фото",
        isCorrect: true,
        feedback: "Правильно! Всегда спрашивай разрешение, прежде чем публиковать фото других людей.",
      },
      {
        text: "Сразу выложить — они же друзья",
        isCorrect: false,
        feedback: "Даже друзьям может не понравиться фото. Всегда лучше спросить сначала!",
      },
      {
        text: "Выложить, но замазать лица",
        isCorrect: false,
        feedback: "Это неплохо, но лучше всего — просто спросить разрешение у друзей.",
      },
    ],
  },
  {
    id: 4,
    situation: "Одноклассники создали чат и высмеивают там другого ученика. Тебя добавили в этот чат. Что делать?",
    options: [
      {
        text: "Буду молча наблюдать, чтобы не связываться",
        isCorrect: false,
        feedback: "Молчание — это тоже участие. Важно не поддерживать травлю даже молчанием.",
      },
      {
        text: "Присоединюсь к шуткам, чтобы не выделяться",
        isCorrect: false,
        feedback: "Это кибербуллинг. Участие в травле может очень сильно ранить человека.",
      },
      {
        text: "Выйду из чата и расскажу взрослому",
        isCorrect: true,
        feedback: "Молодец! Нужно выйти из такого чата и обязательно рассказать взрослому о травле.",
      },
    ],
  },
]

export function SocialTower({ onComplete }: { onComplete: () => void }) {
  const [currentScenario, setCurrentScenario] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const scenario = scenarios[currentScenario]
  const progress = ((currentScenario + (showFeedback ? 1 : 0)) / scenarios.length) * 100

  const handleSelect = (optionIndex: number) => {
    if (showFeedback) return
    setSelectedOption(optionIndex)
    setShowFeedback(true)
    
    if (scenario.options[optionIndex].isCorrect) {
      setCorrectAnswers(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(prev => prev + 1)
      setSelectedOption(null)
      setShowFeedback(false)
    } else {
      setIsComplete(true)
    }
  }

  if (isComplete) {
    const passed = correctAnswers >= 3
    return (
      <motion.div 
        className="text-center py-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6 ${
          passed ? 'bg-green-100' : 'bg-amber-100'
        }`}>
          {passed ? (
            <CheckCircle className="w-14 h-14 text-green-500" />
          ) : (
            <AlertTriangle className="w-14 h-14 text-amber-500" />
          )}
        </div>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          {passed ? "Отлично!" : "Попробуй ещё раз!"}
        </h3>
        
        <p className="text-slate-600 mb-4">
          Правильных ответов: {correctAnswers} из {scenarios.length}
        </p>
        
        <div className="bg-purple-50 rounded-xl p-4 mb-6 text-left">
          <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
            <Heart className="w-5 h-5" /> Запомни главное:
          </h4>
          <ul className="text-sm text-purple-700 space-y-1">
            <li>• Никогда не делись личными данными с незнакомцами</li>
            <li>• Не участвуй в травле — даже молчаливо</li>
            <li>• Всегда спрашивай разрешение перед публикацией чужих фото</li>
            <li>• При проблемах — обращайся к взрослым</li>
          </ul>
        </div>
        
        {passed ? (
          <Button 
            onClick={onComplete}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-xl font-bold text-lg"
          >
            Получить награду! 🎉
          </Button>
        ) : (
          <Button 
            onClick={() => {
              setCurrentScenario(0)
              setSelectedOption(null)
              setShowFeedback(false)
              setCorrectAnswers(0)
              setIsComplete(false)
            }}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-bold text-lg"
          >
            Попробовать снова
          </Button>
        )}
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
          <MessageCircle className="w-9 h-9 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Башня Соцсетей</h2>
        <p className="text-slate-500 text-sm mt-1">Безопасность в социальных сетях</p>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Ситуация {currentScenario + 1} из {scenarios.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Scenario */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScenario}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-4"
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-100">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-200 flex items-center justify-center shrink-0">
                <UserX className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-slate-700 font-medium leading-relaxed">
                {scenario.situation}
              </p>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {scenario.options.map((option, index) => {
              const isSelected = selectedOption === index
              const showResult = showFeedback && isSelected
              
              return (
                <motion.button
                  key={index}
                  onClick={() => handleSelect(index)}
                  disabled={showFeedback}
                  className={`w-full p-4 rounded-xl text-left transition-all border-2 ${
                    showResult
                      ? option.isCorrect
                        ? 'bg-green-50 border-green-400'
                        : 'bg-red-50 border-red-400'
                      : showFeedback && option.isCorrect
                        ? 'bg-green-50 border-green-400'
                        : 'bg-white border-slate-200 hover:border-purple-300 hover:bg-purple-50'
                  } ${showFeedback ? 'cursor-default' : 'cursor-pointer'}`}
                  whileHover={!showFeedback ? { scale: 1.02 } : {}}
                  whileTap={!showFeedback ? { scale: 0.98 } : {}}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      showResult
                        ? option.isCorrect
                          ? 'bg-green-400'
                          : 'bg-red-400'
                        : showFeedback && option.isCorrect
                          ? 'bg-green-400'
                          : 'bg-slate-200'
                    }`}>
                      {showResult ? (
                        option.isCorrect ? (
                          <ThumbsUp className="w-4 h-4 text-white" />
                        ) : (
                          <ThumbsDown className="w-4 h-4 text-white" />
                        )
                      ) : showFeedback && option.isCorrect ? (
                        <ThumbsUp className="w-4 h-4 text-white" />
                      ) : (
                        <span className="text-slate-500 font-bold text-sm">{index + 1}</span>
                      )}
                    </div>
                    <span className={`font-medium ${
                      showResult
                        ? option.isCorrect ? 'text-green-700' : 'text-red-700'
                        : showFeedback && option.isCorrect
                          ? 'text-green-700'
                          : 'text-slate-700'
                    }`}>
                      {option.text}
                    </span>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {showFeedback && selectedOption !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-4 rounded-xl ${
                  scenario.options[selectedOption].isCorrect
                    ? 'bg-green-100 border border-green-300'
                    : 'bg-amber-100 border border-amber-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  {scenario.options[selectedOption].isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <p className={`text-sm font-medium ${
                    scenario.options[selectedOption].isCorrect ? 'text-green-700' : 'text-amber-700'
                  }`}>
                    {scenario.options[selectedOption].feedback}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Next button */}
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-end"
            >
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2"
              >
                {currentScenario < scenarios.length - 1 ? 'Далее' : 'Завершить'}
                <Share2 className="w-4 h-4" />
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
