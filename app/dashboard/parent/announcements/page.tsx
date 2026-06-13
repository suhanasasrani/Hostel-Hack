'use client'

import { motion } from 'framer-motion'
import { Bell, Filter, Eye, EyeOff, Megaphone, Zap, AlertTriangle, Calendar } from 'lucide-react'
import { useMemo, useState } from 'react'
import { getAnnouncements } from '@/lib/actions/admin'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { formatDate } from '@/lib/format-request'

export default function AnnouncementsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [announcements, setAnnouncements] = useState<
    { id: string; title: string; category: string; priority: string; date: string; time: string; read: boolean; content: string }[]
  >([])
  const [loading, setLoading] = useState(true)

  useSafeAsyncEffect(async (isActive) => {
    const res = await getAnnouncements()
    if (!isActive()) return
    if (res.success && res.data) {
      setAnnouncements(
        res.data.map((a) => ({
          id: a.id,
          title: a.title,
          category: /mess/i.test(a.title) ? 'mess' : /water|maintenance/i.test(a.title) ? 'maintenance' : 'hostel',
          priority: a.priority === 'high' ? 'high' : 'normal',
          date: formatDate(a.created_at),
          time: new Date(a.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          read: false,
          content: a.description,
        }))
      )
    }
    setLoading(false)
  }, [])

  const filteredAnnouncements = useMemo(
    () => (selectedCategory === 'all' ? announcements : announcements.filter((a) => a.category === selectedCategory)),
    [announcements, selectedCategory]
  )
  const categories = [
    { id: 'all', label: 'All Announcements', icon: Bell },
    { id: 'hostel', label: 'Hostel Notices', icon: Megaphone },
    { id: 'maintenance', label: 'Maintenance', icon: Zap },
    { id: 'emergency', label: 'Emergency', icon: AlertTriangle },
    { id: 'mess', label: 'Mess Updates', icon: Calendar },
  ]

  const unreadCount = announcements.filter((a) => !a.read).length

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
        <div className="flex items-start justify-between">
          <div>
            <h1 className="dashboard-heading font-heading font-black">Announcements</h1>
            <p className="text-gray-600 text-lg mt-2">Stay updated with hostel news and notices</p>
          </div>
          {unreadCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="neo-button-primary"
            >
              {unreadCount} Unread
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Category Filter */}
      <motion.div variants={itemVariants} className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <motion.button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              whileHover={{ scale: 1.05 }}
              className={`neo-border px-4 py-3 font-bold text-sm flex items-center gap-2 flex-shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-blue-400 text-white'
                  : 'bg-white text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Icon size={18} />
              {cat.label}
            </motion.button>
          )
        })}
      </motion.div>

      {/* Announcements List */}
      <motion.div variants={containerVariants} className="space-y-4">
        {filteredAnnouncements.map((announcement, idx) => {
          const categoryObj = categories.find(c => c.id === announcement.category)
          const isExpanded = expandedId === announcement.id

          return (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`neo-card cursor-pointer transition-all ${
                announcement.priority === 'high'
                  ? 'bg-red-50'
                  : announcement.category === 'mess'
                  ? 'bg-orange-50'
                  : 'bg-blue-50'
              } ${!announcement.read ? 'neo-border border-l-4 border-l-blue-600' : ''}`}
              onClick={() => setExpandedId(isExpanded ? null : announcement.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="text-3xl flex-shrink-0">{announcement.image}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-heading font-black text-gray-900">
                        {announcement.title}
                      </h3>
                      {!announcement.read && (
                        <span className="w-3 h-3 bg-blue-600 rounded-full" />
                      )}
                    </div>

                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <span className="text-xs font-bold bg-white px-2 py-1 neo-border">
                        {categoryObj?.label}
                      </span>
                      <span className={`text-xs font-bold px-2 py-1 neo-border ${
                        announcement.priority === 'high'
                          ? 'bg-red-300 text-red-900'
                          : announcement.priority === 'normal'
                          ? 'bg-blue-300 text-blue-900'
                          : 'bg-gray-300 text-gray-900'
                      }`}>
                        {announcement.priority.charAt(0).toUpperCase() + announcement.priority.slice(1)} Priority
                      </span>
                    </div>

                    <p className="text-sm text-gray-600">
                      {announcement.date} at {announcement.time}
                    </p>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 p-4 bg-white neo-border"
                      >
                        <p className="text-gray-900 leading-relaxed">{announcement.content}</p>
                      </motion.div>
                    )}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="p-2 hover:bg-white rounded-full neo-border"
                >
                  {isExpanded ? (
                    <EyeOff size={20} className="text-gray-600" />
                  ) : (
                    <Eye size={20} className="text-gray-600" />
                  )}
                </motion.button>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Statistics */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <p className="text-xs font-bold text-gray-700 mb-2">TOTAL ANNOUNCEMENTS</p>
          <p className="text-3xl font-heading font-black text-gray-900">{announcements.length}</p>
          <p className="text-xs text-gray-600 mt-1">this month</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-100 to-green-200">
          <p className="text-xs font-bold text-gray-700 mb-2">READ ANNOUNCEMENTS</p>
          <p className="text-3xl font-heading font-black text-gray-900">
            {announcements.filter(a => a.read).length}
          </p>
          <p className="text-xs text-gray-600 mt-1">marked as read</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-orange-100 to-orange-200">
          <p className="text-xs font-bold text-gray-700 mb-2">UNREAD ANNOUNCEMENTS</p>
          <p className="text-3xl font-heading font-black text-gray-900">{unreadCount}</p>
          <p className="text-xs text-gray-600 mt-1">needs attention</p>
        </motion.div>
      </motion.div>

      {/* Archive Info */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="flex items-start gap-3">
          <Megaphone size={24} className="text-purple-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-heading font-black text-gray-900 mb-2">Notification Preferences</h3>
            <p className="text-sm text-gray-600">Enable notifications to receive announcements on your device. You can customize which categories to receive alerts for.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="neo-button-secondary text-sm mt-3"
            >
              Manage Preferences
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
