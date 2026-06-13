'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { compatibilityQuizData } from '@/lib/mock-data'

export default function CompatibilityQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (score: number) => {
    const newScores = [...scores, score]
    setScores(newScores)

    if (newScores.length === compatibilityQuizData.questions.length) {
      setShowResult(true)
    } else {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const compatibilityScore = Math.round(
    (scores.reduce((a, b) => a + b, 0) / (compatibilityQuizData.questions.length * 2)) * 100
  )

  const question = compatibilityQuizData.questions[currentQuestion]

  if (showResult) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="neo-card text-center space-y-6"
      >
        <h2 className="text-3xl font-heading font-black">Your Compatibility Score</h2>
        
        <div className="flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-40 h-40 rounded-full neo-border flex items-center justify-center bg-gradient-to-br from-green-400 to-blue-400"
          >
            <div className="text-center">
              <div className="text-6xl font-heading font-black text-white">
                {compatibilityScore}%
              </div>
              <div className="text-sm font-bold text-white mt-2">Match Rate</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-lg font-bold mb-2">
            {compatibilityScore >= 80
              ? ' Perfect Match!'
              : compatibilityScore >= 60
              ? ' Good Compatibility'
              : ' Fair Match'}
          </p>
          <p className="text-gray-600">
            {compatibilityScore >= 80
              ? 'You and your roommate have excellent compatibility. A great dorm experience awaits!'
              : compatibilityScore >= 60
              ? 'You have good compatibility. With mutual respect, you&apos;ll get along great!'
              : 'You have different preferences. Communication is key for a successful partnership!'}
          </p>
        </motion.div>

        <button
          onClick={() => {
            setCurrentQuestion(0)
            setScores([])
            setShowResult(false)
          }}
          className="neo-button-primary"
        >
          Retake Quiz
        </button>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="neo-card space-y-6"
    >
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-heading font-black">
            Roommate Compatibility Quiz
          </h2>
          <p className="text-sm font-bold bg-yellow-300 px-3 py-1 neo-border">
            {currentQuestion + 1}/{compatibilityQuizData.questions.length}
          </p>
        </div>
        <div className="w-full bg-gray-200 h-2 neo-border overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / compatibilityQuizData.questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-blue-400"
          />
        </div>
      </div>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-xl font-bold mb-6">{question.question}</h3>
        <div className="space-y-3">
          {question.options.map((option, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(i)}
              className="w-full neo-button-outline text-left p-4 hover:bg-yellow-100"
            >
              {option}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <p className="text-sm text-gray-600 text-center">
        Based on your answers, we&apos;ll find the perfect roommate match!
      </p>
    </motion.div>
  )
}
