'use client'

import { motion } from 'framer-motion'
import { Utensils, Heart, TrendingUp, Users, Star, Calendar } from 'lucide-react'
import { useState } from 'react'

export default function MessWellnessPage() {
  const [selectedDay, setSelectedDay] = useState('Monday')

  const messStats = {
    attendanceRate: 94,
    foodRating: 4.2,
    mealConsistency: 'Excellent',
    nutritionScore: 8.5,
  }

  const todayMenu = [
    { meal: 'Breakfast', time: '7:00 AM - 9:00 AM', items: 'Idli, Dosa, Sambar, Coconut Chutney' },
    { meal: 'Lunch', time: '12:00 PM - 2:00 PM', items: 'Rice, Dal Makhani, Paneer Curry, Roti, Salad' },
    { meal: 'Snacks', time: '4:00 PM - 5:00 PM', items: 'Chai, Pakora, Biscuits' },
    { meal: 'Dinner', time: '7:30 PM - 9:30 PM', items: 'Biryani, Raita, Pickle, Dessert' },
  ]

  const weeklyMenu = {
    Monday: ['Idli Sambar', 'Rice Dal Makhani', 'Chai & Samosa'],
    Tuesday: ['Dosa Chutney', 'Paneer Curry & Roti', 'Chai & Pakora'],
    Wednesday: ['Upma', 'Chicken Curry & Rice', 'Tea & Biscuit'],
    Thursday: ['Poha', 'Chana Masala & Bread', 'Coffee & Cake'],
    Friday: ['Paratha', 'Fish Curry & Rice', 'Milk & Cookie'],
    Saturday: ['Puri Bhaji', 'Mutton Biryani', 'Chai & Fafda'],
    Sunday: ['Dosa', 'Paneer Biryani', 'Tea & Jalebi'],
  }

  const mealAttendance = [
    { date: '22 Oct', breakfast: true, lunch: true, snacks: false, dinner: true, total: '3/4' },
    { date: '21 Oct', breakfast: true, lunch: true, snacks: true, dinner: true, total: '4/4' },
    { date: '20 Oct', breakfast: false, lunch: true, snacks: true, dinner: true, total: '3/4' },
    { date: '19 Oct', breakfast: true, lunch: true, snacks: true, dinner: true, total: '4/4' },
    { date: '18 Oct', breakfast: true, lunch: true, snacks: false, dinner: true, total: '3/4' },
    { date: '17 Oct', breakfast: true, lunch: true, snacks: true, dinner: true, total: '4/4' },
    { date: '16 Oct', breakfast: true, lunch: true, snacks: true, dinner: true, total: '4/4' },
  ]

  const foodRatings = [
    { item: 'Breakfast Quality', rating: 4.5, reviews: 'Tasty and fresh' },
    { item: 'Lunch Portions', rating: 4.2, reviews: 'Good quantity' },
    { item: 'Dinner Variety', rating: 4.0, reviews: 'Could be more varied' },
    { item: 'Hygiene Standards', rating: 4.8, reviews: 'Excellent hygiene' },
  ]

  const wellnessIndicators = [
    { name: 'Meal Consistency', value: 94, unit: '%', color: 'green', description: 'Regular meals attendance' },
    { name: 'Hostel Participation', value: 87, unit: '%', color: 'blue', description: 'Active in hostel events' },
    { name: 'Health Score', value: 8.5, unit: '/10', color: 'purple', description: 'Overall wellness index' },
    { name: 'Nutrition Balance', value: 85, unit: '%', color: 'orange', description: 'Balanced diet intake' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="dashboard-heading font-heading font-black">Mess & Wellness</h1>
        <p className="text-gray-600 text-lg mt-2">Monitor meal participation and hostel wellness</p>
      </motion.div>

      {/* Wellness Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-100 to-green-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">MEAL ATTENDANCE</p>
            <Utensils size={20} className="text-green-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{messStats.attendanceRate}%</p>
          <p className="text-xs text-gray-600 mt-2">this month</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-yellow-100 to-yellow-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">FOOD RATING</p>
            <Star size={20} className="text-yellow-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{messStats.foodRating}</p>
          <p className="text-xs text-gray-600 mt-2">out of 5 stars</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-purple-100 to-purple-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">WELLNESS SCORE</p>
            <Heart size={20} className="text-purple-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{messStats.nutritionScore}</p>
          <p className="text-xs text-gray-600 mt-2">overall health index</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">MEAL CONSISTENCY</p>
            <TrendingUp size={20} className="text-blue-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{messStats.mealConsistency}</p>
          <p className="text-xs text-gray-600 mt-2">participation trend</p>
        </motion.div>
      </motion.div>

      {/* Today's Menu */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Today&apos;s Menu</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {todayMenu.map((menu, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className={`neo-border p-4 ${
                idx === 0 || idx === 1 ? 'bg-orange-50' : idx === 2 ? 'bg-yellow-50' : 'bg-purple-50'
              }`}
            >
              <p className="font-heading font-black text-gray-900 mb-2">{menu.meal}</p>
              <p className="text-xs font-bold text-gray-600 mb-2">{menu.time}</p>
              <p className="text-sm text-gray-700">{menu.items}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Menu */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Weekly Menu</h3>
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {Object.keys(weeklyMenu).map((day) => (
            <motion.button
              key={day}
              onClick={() => setSelectedDay(day)}
              whileHover={{ scale: 1.05 }}
              className={`neo-border px-4 py-2 font-bold text-sm flex-shrink-0 ${
                selectedDay === day
                  ? 'bg-blue-400 text-white'
                  : 'bg-white text-gray-900 hover:bg-gray-100'
              }`}
            >
              {day}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {weeklyMenu[selectedDay as keyof typeof weeklyMenu]?.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="neo-border p-4 bg-blue-50"
            >
              <p className="font-bold text-gray-900">{item}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Meal Attendance */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Meal Attendance</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="neo-border border-b-4">
                <th className="text-left p-4 font-bold">Date</th>
                <th className="text-center p-4 font-bold">Breakfast</th>
                <th className="text-center p-4 font-bold">Lunch</th>
                <th className="text-center p-4 font-bold">Snacks</th>
                <th className="text-center p-4 font-bold">Dinner</th>
                <th className="text-center p-4 font-bold">Total</th>
              </tr>
            </thead>
            <tbody>
              {mealAttendance.map((att, idx) => (
                <tr key={idx} className="neo-border border-b-2 hover:bg-gray-50">
                  <td className="p-4 font-bold text-gray-900">{att.date}</td>
                  <td className="p-4 text-center">
                    <span className={`text-lg ${att.breakfast ? 'text-green-600' : 'text-red-600'}`}>
                      {att.breakfast ? '' : ''}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`text-lg ${att.lunch ? 'text-green-600' : 'text-red-600'}`}>
                      {att.lunch ? '' : ''}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`text-lg ${att.snacks ? 'text-green-600' : 'text-red-600'}`}>
                      {att.snacks ? '' : ''}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`text-lg ${att.dinner ? 'text-green-600' : 'text-red-600'}`}>
                      {att.dinner ? '' : ''}
                    </span>
                  </td>
                  <td className="p-4 text-center font-bold bg-gray-50 neo-border">{att.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Food Ratings */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Food & Service Ratings</h3>
        <div className="space-y-4">
          {foodRatings.map((rating, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 4 }}
              className="neo-border p-4 bg-amber-50"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold text-gray-900">{rating.item}</p>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-black text-lg text-amber-600">{rating.rating}</span>
                  <span className="text-sm text-amber-600">{''.repeat(Math.floor(rating.rating))}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">{rating.reviews}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Wellness Indicators */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Wellness Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wellnessIndicators.map((indicator, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`neo-border p-4 ${
                indicator.color === 'green'
                  ? 'bg-green-50'
                  : indicator.color === 'blue'
                  ? 'bg-blue-50'
                  : indicator.color === 'purple'
                  ? 'bg-purple-50'
                  : 'bg-orange-50'
              }`}
            >
              <p className="font-bold text-gray-900 mb-3">{indicator.name}</p>
              <div className="mb-3">
                <div className="w-full bg-gray-200 h-4 neo-border overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${indicator.value}%` }}
                    transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                    className={`h-full ${
                      indicator.color === 'green'
                        ? 'bg-green-400'
                        : indicator.color === 'blue'
                        ? 'bg-blue-400'
                        : indicator.color === 'purple'
                        ? 'bg-purple-400'
                        : 'bg-orange-400'
                    }`}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-600">{indicator.description}</p>
                <p className="font-heading font-black text-lg">
                  {indicator.value}{indicator.unit}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Nutritional Guidelines */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-green-50 to-emerald-50">
        <h3 className="text-lg font-heading font-black mb-4 flex items-center gap-2">
          <Heart size={24} className="text-green-600" />
          Nutritional Guidelines
        </h3>
        <div className="space-y-2 text-sm">
          <p className="text-gray-700"> Balanced meals including proteins, carbs, and vegetables daily</p>
          <p className="text-gray-700"> Fresh produce sourced from certified suppliers</p>
          <p className="text-gray-700"> Dietary preferences accommodated upon request</p>
          <p className="text-gray-700"> Regular nutritional counseling available</p>
          <p className="text-gray-700"> Hygiene standards certified quarterly</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
