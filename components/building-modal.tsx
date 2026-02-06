"use client"

import React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, BookOpen, Rocket, Lightbulb } from "lucide-react"
import { useGame, type BuildingId } from "@/lib/game-context"
import { PasswordHouse } from "@/components/buildings/password-house"
import { PhishingLake } from "@/components/buildings/phishing-lake"
import { CentralBank } from "@/components/buildings/central-bank"
import { AppMarket } from "@/components/buildings/app-market"
import { CloudCenter } from "@/components/buildings/cloud-center"
import { AntivirusHQ } from "@/components/buildings/antivirus-hq"
import { SuccessModal } from "@/components/success-modal"
import { Button } from "@/components/ui/button"

const buildingComponents: Record<BuildingId, React.ComponentType<{ onComplete: () => void }>> = {
  password: PasswordHouse,
  phishing: PhishingLake,
  bank: CentralBank,
  appstore: AppMarket,
  cloud: CloudCenter,
}

const buildingNames: Record<BuildingId, string> = {
  password: "Дом Паролей",
  phishing: "Озеро Правды",
  bank: "Центральный Банк",
  appstore: "Магазин Приложений",
  cloud: "Облачное Хранилище",
}

// Theory lesson content for each building
const buildingLessons: Record<BuildingId, { title: string; content: string; icon: string }> = {
  password: {
    title: "Секреты надёжных паролей",
    content: "Хороший пароль - как секретный код супергероя! Он должен быть длинным (минимум 8 символов), содержать заглавные и строчные буквы, цифры и специальные знаки. Никогда не используй своё имя или дату рождения - злодеи могут их угадать!",
    icon: "🔐",
  },
  phishing: {
    title: "Как распознать обман в интернете",
    content: "Фишинг - это когда злоумышленники притворяются кем-то другим, чтобы украсть твои данные. Они могут присылать поддельные письма от банков или соцсетей. Всегда проверяй адрес отправителя и не переходи по подозрительным ссылкам!",
    icon: "🎣",
  },
  bank: {
    title: "Безопасность банковских карт",
    content: "Банковская карта хранит важные секреты. Никогда не говори никому CVV-код (три цифры на обратной стороне карты) и ПИН-код! Даже если звонит \"сотрудник банка\" - настоящий банк никогда не спрашивает эти данные по телефону.",
    icon: "💳",
  },
  appstore: {
    title: "Правила безопасной загрузки приложений",
    content: "Прежде чем скачать приложение, проверь: много ли у него скачиваний? Какие отзывы пишут люди? Официальный ли это разработчик? Скачивай программы только из проверенных магазинов - App Store и Google Play.",
    icon: "📱",
  },
  cloud: {
    title: "Резервное копирование данных",
    content: "Резервная копия (бэкап) - это как запасной ключ от дома. Если потеряешь телефон или сломается компьютер, ты не потеряешь свои фотографии и файлы! Храни важное в облаке или на внешнем диске.",
    icon: "☁️",
  },
}

const buildingMessages: Record<BuildingId, string> = {
  password: "Теперь ты знаешь, как создавать надёжные пароли!",
  phishing: "Ты научился распознавать фишинговые сообщения!",
  bank: "Ты изучил основы безопасного использования банковских приложений!",
  appstore: "Теперь ты знаешь, как безопасно скачивать приложения!",
  cloud: "Теперь ты знаешь, как защитить свои данные с помощью бэкапов!",
}

// Building colors for styling
const buildingColors: Record<BuildingId, { primary: string; secondary: string; accent: string }> = {
  password: { primary: "#FF6B6B", secondary: "#EE5A5A", accent: "#FFE66D" },
  phishing: { primary: "#4ECDC4", secondary: "#3DBDB5", accent: "#A8E6CF" },
  bank: { primary: "#FFD93D", secondary: "#F9C846", accent: "#FFF8DC" },
  appstore: { primary: "#E74C3C", secondary: "#C0392B", accent: "#FADBD8" },
  cloud: { primary: "#3498DB", secondary: "#2980B9", accent: "#AED6F1" },
}

type ModalStep = "theory" | "practice" | "success"

export function BuildingModal() {
  const { currentBuilding, closeBuilding, completeBuilding, isCompleted } = useGame()
  const [step, setStep] = useState<ModalStep>("theory")

  // Reset step when building changes
  React.useEffect(() => {
    if (currentBuilding) {
      setStep("theory")
    }
  }, [currentBuilding])

  const handleStartMission = () => {
    setStep("practice")
  }

  const handleComplete = () => {
    if (currentBuilding && !isCompleted(currentBuilding)) {
      completeBuilding(currentBuilding)
      setStep("success")
    } else {
      closeBuilding()
    }
  }

  const handleClose = () => {
    setStep("theory")
    closeBuilding()
  }

  const BuildingComponent = currentBuilding ? buildingComponents[currentBuilding] : null
  const lesson = currentBuilding ? buildingLessons[currentBuilding] : null
  const colors = currentBuilding ? buildingColors[currentBuilding] : null

  return (
    <>
      <AnimatePresence>
        {currentBuilding && step !== "success" && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
            />

            {/* Modal */}
            <motion.div
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2
                md:w-[90%] md:max-w-lg md:max-h-[85vh] bg-white rounded-3xl shadow-2xl z-50 
                overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header with color bar */}
              <div 
                className="h-2 w-full"
                style={{ background: colors?.primary }}
              />

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-5 right-4 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 
                  flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {step === "theory" && lesson && (
                    <motion.div
                      key="theory"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="p-6 pt-8"
                    >
                      {/* Lesson Icon */}
                      <div className="text-center mb-6">
                        <div 
                          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl text-5xl mb-4 shadow-lg"
                          style={{ 
                            background: colors?.accent,
                            border: `3px solid ${colors?.primary}`,
                          }}
                        >
                          {lesson.icon}
                        </div>
                      </div>

                      {/* Lesson Title */}
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <BookOpen className="w-5 h-5 text-slate-500" />
                        <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                          Теория
                        </span>
                      </div>
                      <h2 
                        className="text-2xl md:text-3xl font-black text-center mb-6 text-balance"
                        style={{ color: colors?.secondary }}
                      >
                        {lesson.title}
                      </h2>

                      {/* Lesson Content */}
                      <div 
                        className="rounded-2xl p-5 mb-8"
                        style={{ 
                          background: `${colors?.accent}30`,
                          border: `2px solid ${colors?.accent}`,
                        }}
                      >
                        <div className="flex gap-3">
                          <Lightbulb className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: colors?.primary }} />
                          <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                            {lesson.content}
                          </p>
                        </div>
                      </div>

                      {/* Start Mission Button */}
                      <Button
                        onClick={handleStartMission}
                        className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg"
                        style={{ 
                          background: colors?.primary,
                          color: 'white',
                        }}
                      >
                        <Rocket className="w-5 h-5 mr-2" />
                        Начать миссию!
                      </Button>
                    </motion.div>
                  )}

                  {step === "practice" && BuildingComponent && (
                    <motion.div
                      key="practice"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="p-6 pt-8"
                    >
                      <BuildingComponent onComplete={handleComplete} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <SuccessModal
        isOpen={step === "success" && !!currentBuilding}
        onClose={handleClose}
        title={currentBuilding ? buildingNames[currentBuilding] : ""}
        message={currentBuilding ? buildingMessages[currentBuilding] : ""}
      />
    </>
  )
}
