'use client'

import { motion } from 'framer-motion'
import { Star, Clock, Users, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { submitFeedback } from '@/lib/actions/feedback'
import { useStudentId } from '@/lib/use-student-id'

export default function MessPortalPage() {
  const studentId = useStudentId()
  const [rating, setRating] = useState(0)
  const [selectedDay, setSelectedDay] = useState('Monday')
  const [isLoading, setIsLoading] = useState(false)
  const [feedbackData, setFeedbackData] = useState({
    mealType: 'Breakfast',
    feedback: '',
  })

  const todayMenu = {
    breakfast: {
      items: 'Poha, Bread, Butter, Tea, Coffee',
      time: '7:00 AM - 9:00 AM',
      rating: 4,
    },
    lunch: {
      items: 'Dal Makhani, Basmati Rice, Roti, Salad, Lassi',
      time: '12:00 PM - 2:00 PM',
      rating: 5,
    },
    snacks: {
      items: 'Samosa, Tea, Biscuits',
      time: '4:00 PM - 5:00 PM',
      rating: 3,
    },
    dinner: {
      items: 'Paneer Tikka, Naan, Dal, Raita, Pickle',
      time: '7:30 PM - 9:00 PM',
      rating: 4,
    },
  }

  const weeklyMenu = {
    Monday: { breakfast: 'Poha, Tea', lunch: 'Dal Makhani, Rice', snacks: 'Samosa', dinner: 'Paneer Tikka' },
    Tuesday: { breakfast: 'Upma, Coffee', lunch: 'Chole Kulche, Raita', snacks: 'Cake, Tea', dinner: 'Tandoori Roti' },
    Wednesday: { breakfast: 'Dosa, Tea', lunch: 'Veg Biryani, Salad', snacks: 'Pakora, Tea', dinner: 'Dal Tadka' },
    Thursday: { breakfast: 'Idli, Sambar', lunch: 'Butter Chicken, Naan', snacks: 'Biscuits, Tea', dinner: 'Fish Curry' },
    Friday: { breakfast: 'Paratha, Butter', lunch: 'Rajma Rice, Pickle', snacks: 'Jalebi, Tea', dinner: 'Paneer Butter' },
    Saturday: { breakfast: 'Puri Bhaji, Tea', lunch: 'Veg Pulao, Dahi', snacks: 'Samosa, Tea', dinner: 'Egg Fried Rice' },
    Sunday: { breakfast: 'Aloo Paratha, Curd', lunch: 'Nihari, Naan', snacks: 'Barfi, Tea', dinner: 'Chicken Tikka' },
  }

  const mealAttendance = {
    totalMeals: 92,
    attended: 78,
    missed: 14,
    percentage: 85,
  }

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2">Mess Portal</h1>
        <p className="text-gray-600 text-lg">Track meals & stay informed</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <motion.div whileHover={{ y: -4 }} className="neo-card neo-border p-4 bg-blue-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-600 text-xs font-bold">TOTAL</p>
            <Users size={18} className="text-blue-400" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{mealAttendance.totalMeals}</p>
          <p className="text-xs text-gray-600 mt-2">meals this semester</p>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="neo-card neo-border p-4 bg-green-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-600 text-xs font-bold">ATTENDED</p>
            <TrendingUp size={18} className="text-green-400" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{mealAttendance.attended}</p>
          <p className="text-xs text-gray-600 mt-2">attended</p>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="neo-card neo-border p-4 bg-red-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-600 text-xs font-bold">MISSED</p>
            <Clock size={18} className="text-red-400" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{mealAttendance.missed}</p>
          <p className="text-xs text-gray-600 mt-2">missed</p>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="neo-card neo-border p-4 bg-purple-100">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-600 text-xs font-bold">RATE</p>
            <Star size={18} className="text-purple-400" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{mealAttendance.percentage}%</p>
          <p className="text-xs text-gray-600 mt-2">attendance</p>
        </motion.div>
      </motion.div>

      {/* Today's Menu & Weekly Menu - Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's Menu */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="space-y-4">
          <h2 className="text-2xl font-heading font-black">Today's Menu</h2>

          <div className="space-y-3">
            {Object.entries(todayMenu).map(([mealType, details]) => (
              <motion.div
                key={mealType}
                whileHover={{ x: 4 }}
                className={`neo-card neo-border p-4 hover:shadow-md transition-all cursor-pointer ${
                  mealType === 'breakfast'
                    ? 'bg-amber-50'
                    : mealType === 'lunch'
                    ? 'bg-green-50'
                    : mealType === 'snacks'
                    ? 'bg-pink-50'
                    : 'bg-indigo-50'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-heading font-black text-gray-900 capitalize text-base">{mealType}</h3>
                      <span className="text-xs bg-gray-100 px-2 py-1 neo-border font-bold text-gray-700">
                        {details.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 font-semibold">{details.items}</p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        className={idx < details.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Menu */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="space-y-4">
          <h2 className="text-2xl font-heading font-black">Weekly Menu</h2>

          <div className="space-y-3">
            {/* Day Selector */}
            <div className="grid grid-cols-7 gap-2">
              {Object.keys(weeklyMenu).map((day) => (
                <motion.button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`neo-border p-2 text-xs font-bold transition-all ${
                    selectedDay === day
                      ? 'bg-gray-900 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {day.slice(0, 3)}
                </motion.button>
              ))}
            </div>

            {/* Selected Day Menu */}
            <div className="space-y-2">
              {Object.entries(weeklyMenu[selectedDay as keyof typeof weeklyMenu]).map(([mealType, items]) => (
                <motion.div
                  key={mealType}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`neo-border p-3 ${
                    mealType === 'breakfast'
                      ? 'bg-amber-50'
                      : mealType === 'lunch'
                      ? 'bg-green-50'
                      : mealType === 'snacks'
                      ? 'bg-pink-50'
                      : 'bg-indigo-50'
                  }`}
                >
                  <p className="text-xs font-bold text-gray-600 capitalize mb-1">{mealType}</p>
                  <p className="text-sm font-semibold text-gray-800">{items}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Updates & Contact - Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Announcements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="neo-card neo-border p-6 bg-white"
        >
          <h2 className="text-2xl font-heading font-black mb-5 text-gray-900">Updates</h2>
          <div className="space-y-3">
            {[
              { title: 'Timing Change', desc: 'Lunch now 12:30 PM - 2:00 PM starting next week' },
              { title: 'Vegetarian Menu', desc: 'Every Wednesday: Plant-based menu available' },
              { title: 'Diet Registration', desc: 'Submit preferences by Oct 25 for November meals' },
            ].map((ann, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="neo-border p-3 bg-gray-50"
              >
                <p className="font-heading font-black text-gray-900 text-sm">{ann.title}</p>
                <p className="text-xs text-gray-600 mt-1 font-semibold">{ann.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact & Plans */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="neo-card neo-border p-6 bg-white"
          >
            <h3 className="font-heading font-black text-gray-900 mb-4 text-lg">Contact</h3>
            <div className="space-y-3">
              <div className="neo-border bg-orange-50 p-3">
                <p className="text-xs text-gray-600 font-bold mb-1">MESS MANAGER</p>
                <p className="font-heading font-black text-gray-900 text-sm">Rajesh Singh</p>
                <p className="text-xs font-bold text-gray-700 mt-1">+91 98765 43210</p>
              </div>
              <div className="neo-border bg-sky-50 p-3">
                <p className="text-xs text-gray-600 font-bold mb-1">OFFICE HOURS</p>
                <p className="font-bold text-gray-900 text-sm">2:00 PM - 5:00 PM</p>
                <p className="text-xs text-gray-600 mt-1">Mon - Sat</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="neo-card neo-border p-4 bg-white"
          >
            <h3 className="font-heading font-black text-gray-900 mb-3 text-base">Monthly Plans</h3>
            <div className="space-y-2">
              {[
                { name: 'Standard', price: 2500 },
                { name: 'Vegetarian', price: 2200 },
                { name: 'Premium', price: 3000 },
              ].map((plan, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="neo-border bg-lime-50 p-2 flex justify-between items-center"
                >
                  <span className="font-bold text-gray-800 text-sm">{plan.name}</span>
                  <span className="font-heading font-black text-gray-900 text-sm">{plan.price}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Feedback Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="neo-card neo-border p-6 bg-white"
      >
        <h2 className="text-2xl font-heading font-black mb-5 text-gray-900">Share Feedback</h2>
        <form onSubmit={async (e) => {
          e.preventDefault()
          if (!studentId || rating === 0 || !feedbackData.feedback.trim()) return
          setIsLoading(true)
          try {
            const result = await submitFeedback(
              studentId,
              feedbackData.mealType,
              feedbackData.feedback,
              rating,
              'Meal Quality'
            )
            if (result.success) {
              alert('Feedback submitted successfully!')
              setFeedbackData({ mealType: 'Breakfast', feedback: '' })
              setRating(0)
            } else {
              alert('Error: ' + result.error)
            }
          } finally {
            setIsLoading(false)
          }
        }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-bold mb-2 text-gray-800 text-sm">Select Meal</label>
            <select value={feedbackData.mealType} onChange={(e) => setFeedbackData({...feedbackData, mealType: e.target.value})} className="neo-input w-full bg-white border-2 border-gray-200">
              <option value="Breakfast">Today's Breakfast</option>
              <option value="Lunch">Today's Lunch</option>
              <option value="Snacks">Today's Snacks</option>
              <option value="Dinner">Today's Dinner</option>
            </select>
          </div>

          <div>
            <label className="block font-bold mb-2 text-gray-800 text-sm">Rate your meal</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className={`neo-border p-2 flex-1 transition-all ${
                    rating >= star ? 'bg-amber-300' : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <Star
                    size={18}
                    className={`mx-auto ${rating >= star ? 'fill-amber-600 text-amber-600' : 'text-gray-400'}`}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block font-bold mb-2 text-gray-800 text-sm">Comments</label>
            <textarea
              value={feedbackData.feedback}
              onChange={(e) => setFeedbackData({...feedbackData, feedback: e.target.value})}
              placeholder="Share your feedback..."
              className="neo-input w-full h-20 resize-none bg-white border-2 border-gray-200"
              required
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading || !studentId || rating === 0 || !feedbackData.feedback.trim()}
            className="neo-button-primary md:col-span-2 font-bold disabled:opacity-50"
          >
            {isLoading ? 'Submitting...' : 'Submit'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
