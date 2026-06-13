'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, Phone, MapPin, X } from 'lucide-react'

export default function EmergencySOSButton() {
  const [isActive, setIsActive] = useState(false)
  const [isTriggered, setIsTriggered] = useState(false)

  const handleTriggerSOS = () => {
    setIsTriggered(true)
    setTimeout(() => {
      setIsTriggered(false)
      setIsActive(false)
    }, 3000)
  }

  return (
    <>
      {/* Floating SOS Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsActive(!isActive)}
        className={`fixed bottom-8 left-8 w-16 h-16 neo-button-outline rounded-full flex items-center justify-center z-40 ${
          isActive ? 'ring-4 ring-red-600' : ''
        }`}
        style={{
          boxShadow: isActive ? '0 0 20px #FF6B6B' : '8px 8px 0 #111111',
        }}
      >
        <AlertCircle className={isActive ? 'text-red-600 animate-pulse' : 'text-gray-700'} size={24} />
      </motion.button>

      {/* SOS Modal */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setIsActive(false)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="neo-card max-w-md w-full mx-4"
            >
              {!isTriggered ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-heading font-black text-red-600 flex items-center gap-2">
                      <AlertCircle size={28} />
                      Emergency SOS
                    </h2>
                    <button
                      onClick={() => setIsActive(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <p className="text-gray-700 font-medium">Emergency Type:</p>
                    <div className="space-y-2">
                      {[
                        { icon: AlertCircle, label: 'Medical Emergency', color: 'bg-red-400' },
                        { icon: Phone, label: 'Security Threat', color: 'bg-red-400' },
                        { icon: MapPin, label: 'Lost/Disoriented', color: 'bg-orange-400' },
                      ].map((item, i) => {
                        const Icon = item.icon
                        return (
                          <button
                            key={i}
                            className={`neo-button-outline w-full p-3 text-left flex items-center gap-3 hover:bg-gray-100`}
                          >
                            <div className={`${item.color} p-2 rounded-lg`}>
                              <Icon className="text-white" size={20} />
                            </div>
                            <span className="font-medium">{item.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleTriggerSOS}
                    className="neo-button-primary w-full bg-red-600 hover:bg-red-700 text-white py-4 text-lg font-bold"
                  >
                    TRIGGER SOS ALERT
                  </motion.button>

                  <p className="text-xs text-gray-500 text-center">
                    Your location will be shared with hostel authorities immediately.
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center space-y-4 py-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="inline-block"
                  >
                    <AlertCircle size={48} className="text-red-600" />
                  </motion.div>
                  <h3 className="text-2xl font-heading font-black">Alert Sent!</h3>
                  <p className="text-gray-600">
                    Emergency services have been notified. Help is on the way.
                  </p>
                  <p className="text-sm font-bold text-red-600">Response ETA: 2 minutes</p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
