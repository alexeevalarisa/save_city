"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Landmark, 
  CreditCard, 
  Eye, 
  EyeOff, 
  ArrowRightLeft, 
  History, 
  Wallet,
  ShieldAlert,
  Check,
  Lock
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface CentralBankProps {
  onComplete: () => void
}

export function CentralBank({ onComplete }: CentralBankProps) {
  const [balance, setBalance] = useState(1250)
  const [showCVV, setShowCVV] = useState(false)
  const [hasCheckedBalance, setHasCheckedBalance] = useState(false)
  const [hasLearnedCVV, setHasLearnedCVV] = useState(false)
  const [activeTab, setActiveTab] = useState<'main' | 'card' | 'history'>('main')

  const canComplete = hasCheckedBalance && hasLearnedCVV

  const handleCheckBalance = () => {
    setBalance(prev => prev + 100)
    setHasCheckedBalance(true)
  }

  const handleLearnCVV = () => {
    setHasLearnedCVV(true)
  }

  const transactions = [
    { id: 1, text: "Пополнение", amount: "+500", type: "income" },
    { id: 2, text: "Магазин игрушек", amount: "-150", type: "expense" },
    { id: 3, text: "Подарок от бабушки", amount: "+200", type: "income" },
    { id: 4, text: "Книжный магазин", amount: "-100", type: "expense" },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          className="w-20 h-20 mx-auto mb-4 bg-amber-400 rounded-2xl flex items-center justify-center"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring" }}
        >
          <Landmark className="w-10 h-10 text-white" />
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground">
          Центральный Банк
        </h2>
        <p className="text-muted-foreground mt-2">
          Изучи как работает банковское приложение
        </p>
      </div>

      {/* Bank App Mock */}
      <motion.div
        className="bg-card rounded-3xl border-4 border-border shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* App Header */}
        <div className="bg-secondary text-secondary-foreground px-4 py-3 flex items-center justify-between">
          <span className="font-bold">SafeBank</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-success rounded-full" />
            <span className="text-xs">Онлайн</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-2 border-border">
          {[
            { id: 'main', label: 'Главная', icon: Wallet },
            { id: 'card', label: 'Карта', icon: CreditCard },
            { id: 'history', label: 'История', icon: History },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'main' | 'card' | 'history')}
              className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
                activeTab === tab.id 
                  ? 'bg-primary/10 text-primary border-b-2 border-primary -mb-0.5' 
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-4">
          {activeTab === 'main' && (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* Balance Card */}
              <div className="bg-muted rounded-2xl p-4 border-2 border-border">
                <div className="text-sm text-muted-foreground mb-1">Баланс</div>
                <motion.div 
                  className="text-3xl font-black text-foreground"
                  key={balance}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  {balance.toLocaleString()} ₽
                </motion.div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handleCheckBalance}
                  className={`py-6 rounded-xl flex flex-col items-center gap-2 ${
                    hasCheckedBalance 
                      ? 'bg-success hover:bg-success/90 text-white' 
                      : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                  }`}
                >
                  {hasCheckedBalance ? <Check className="w-6 h-6" /> : <Wallet className="w-6 h-6" />}
                  <span className="text-sm font-bold">
                    {hasCheckedBalance ? 'Готово!' : 'Проверить баланс'}
                  </span>
                </Button>
                <Button
                  className="py-6 rounded-xl flex flex-col items-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                >
                  <ArrowRightLeft className="w-6 h-6" />
                  <span className="text-sm font-bold">Перевод</span>
                </Button>
              </div>
            </motion.div>
          )}

          {activeTab === 'card' && (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* Card Visual */}
              <div className="bg-gradient-to-br from-secondary to-primary rounded-2xl p-4 text-white shadow-lg">
                <div className="text-xs opacity-80 mb-6">SafeBank</div>
                <div className="font-mono text-lg tracking-wider mb-4">
                  **** **** **** 1234
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs opacity-80">Владелец</div>
                    <div className="font-bold">IVAN PETROV</div>
                  </div>
                  <div>
                    <div className="text-xs opacity-80">CVV</div>
                    <div className="font-mono font-bold flex items-center gap-2">
                      {showCVV ? '123' : '***'}
                      <button
                        onClick={() => setShowCVV(!showCVV)}
                        className="opacity-80 hover:opacity-100"
                      >
                        {showCVV ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* CVV Warning */}
              <motion.div
                className={`rounded-2xl p-4 border-2 ${
                  hasLearnedCVV 
                    ? 'bg-success/20 border-success' 
                    : 'bg-destructive/20 border-destructive'
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-start gap-3">
                  {hasLearnedCVV ? (
                    <Check className="w-6 h-6 text-success mt-0.5" />
                  ) : (
                    <ShieldAlert className="w-6 h-6 text-destructive mt-0.5" />
                  )}
                  <div>
                    <h4 className={`font-bold ${hasLearnedCVV ? 'text-success' : 'text-destructive'}`}>
                      {hasLearnedCVV ? 'Ты запомнил!' : 'Важно знать!'}
                    </h4>
                    <p className="text-sm text-foreground mt-1">
                      CVV код — это секретный код на обратной стороне карты. 
                      <strong> Никогда не говори его незнакомым людям!</strong>
                    </p>
                    {!hasLearnedCVV && (
                      <Button
                        onClick={handleLearnCVV}
                        className="mt-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
                      >
                        Понятно, запомню!
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {transactions.map((tx, index) => (
                <motion.div
                  key={tx.id}
                  className="flex items-center justify-between p-3 bg-muted rounded-xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="text-foreground">{tx.text}</span>
                  <span className={`font-bold ${
                    tx.type === 'income' ? 'text-success' : 'text-destructive'
                  }`}>
                    {tx.amount} ₽
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Progress Checklist */}
      <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
        <h4 className="font-bold text-foreground mb-3">Задания:</h4>
        <div className="space-y-2">
          <div className={`flex items-center gap-2 ${hasCheckedBalance ? 'text-success' : 'text-muted-foreground'}`}>
            {hasCheckedBalance ? <Check className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            <span>Проверить баланс</span>
          </div>
          <div className={`flex items-center gap-2 ${hasLearnedCVV ? 'text-success' : 'text-muted-foreground'}`}>
            {hasLearnedCVV ? <Check className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            <span>Узнать про CVV код</span>
          </div>
        </div>
      </div>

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
        {canComplete ? 'Завершить задание!' : 'Выполни все задания'}
      </Button>
    </div>
  )
}
