'use client'

import { motion } from 'framer-motion'
import { MessageSquare, PhoneCall, Mail, Send, User, Clock, CheckCircle2, AlertCircle } from 'lucide-react'
import { useState } from 'react'

export default function CommunicationPage() {
  const [selectedConversation, setSelectedConversation] = useState(1)
  const [messageText, setMessageText] = useState('')

  const conversations = [
    {
      id: 1,
      contactType: 'Warden',
      name: 'Mr. Rajesh Singh',
      role: 'Hostel Warden',
      avatar: '',
      lastMessage: 'Your leave request has been approved.',
      lastTime: '2:30 PM',
      unread: 2,
      status: 'Available',
      responseTime: 'Usually responds within 2 hours',
    },
    {
      id: 2,
      contactType: 'Admin',
      name: 'Hostel Admin',
      role: 'Hostel Administration',
      avatar: '',
      lastMessage: 'Fee payment received. Thank you.',
      lastTime: 'Yesterday',
      unread: 0,
      status: 'Available',
      responseTime: 'Usually responds within 4 hours',
    },
    {
      id: 3,
      contactType: 'Support',
      name: 'Support Team',
      role: 'Technical Support',
      avatar: '',
      lastMessage: 'WiFi issue resolved. Please restart your router.',
      lastTime: 'Oct 21',
      unread: 0,
      status: 'Available',
      responseTime: 'Usually responds within 1 hour',
    },
  ]

  const messages = {
    1: [
      { id: 1, sender: 'warden', text: 'Hello! I received your leave request for Diwali.', time: '2:15 PM' },
      { id: 2, sender: 'parent', text: 'Thank you. Can you confirm if it has been approved?', time: '2:20 PM' },
      { id: 3, sender: 'warden', text: 'Yes, your leave has been approved for 01-05 Nov.', time: '2:25 PM' },
      { id: 4, sender: 'warden', text: 'Your leave request has been approved.', time: '2:30 PM' },
      { id: 5, sender: 'parent', text: 'Great! Thank you very much.', time: '2:35 PM' },
    ],
    2: [
      { id: 1, sender: 'admin', text: 'Please update your contact information.', time: '10:15 AM' },
      { id: 2, sender: 'parent', text: 'Updated. Is everything complete?', time: '10:20 AM' },
      { id: 3, sender: 'admin', text: 'Fee payment received. Thank you.', time: '10:25 AM' },
    ],
    3: [
      { id: 1, sender: 'support', text: 'We are aware of the WiFi connectivity issue.', time: '3:45 PM' },
      { id: 2, sender: 'support', text: 'WiFi issue resolved. Please restart your router.', time: '4:00 PM' },
      { id: 3, sender: 'parent', text: 'It works now. Thank you!', time: '4:10 PM' },
    ],
  }

  const currentConversation = conversations.find(c => c.id === selectedConversation)
  const currentMessages = messages[selectedConversation as keyof typeof messages] || []

  const supportTickets = [
    { id: 'TKT-001', subject: 'WiFi Connection Issue', status: 'Resolved', date: '21 Oct 2024' },
    { id: 'TKT-002', subject: 'Fee Payment Query', status: 'Resolved', date: '15 Oct 2024' },
    { id: 'TKT-003', subject: 'Room Maintenance Request', status: 'In Progress', date: '22 Oct 2024' },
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
        <h1 className="dashboard-heading font-heading font-black">Communication Center</h1>
        <p className="text-gray-600 text-lg mt-2">Connect with hostel staff and get support</p>
      </motion.div>

      {/* Main Communication Area */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <div className="lg:col-span-1">
          <motion.div className="neo-card">
            <h3 className="text-lg font-heading font-black mb-4 pb-3 border-b-4 border-gray-200">
              Conversations
            </h3>

            <div className="space-y-2">
              {conversations.map((conv) => (
                <motion.button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left neo-border p-3 transition-colors ${
                    selectedConversation === conv.id
                      ? 'bg-blue-400 text-white'
                      : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{conv.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`font-bold text-sm ${selectedConversation === conv.id ? 'text-white' : 'text-gray-900'}`}>
                        {conv.name}
                      </p>
                      <p className={`text-xs truncate ${selectedConversation === conv.id ? 'text-blue-100' : 'text-gray-600'}`}>
                        {conv.lastMessage}
                      </p>
                    </div>
                    {conv.unread > 0 && (
                      <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2">
          {currentConversation && (
            <motion.div className="neo-card h-full flex flex-col">
              {/* Header */}
              <div className="pb-3 border-b-4 border-gray-200 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{currentConversation.avatar}</span>
                  <div className="flex-1">
                    <p className="font-heading font-black text-gray-900">{currentConversation.name}</p>
                    <p className="text-xs text-gray-600">{currentConversation.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-xs font-bold text-green-600">
                      <span className="w-2 h-2 bg-green-600 rounded-full" />
                      {currentConversation.status}
                    </div>
                    <p className="text-xs text-gray-600">{currentConversation.responseTime}</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-3">
                {currentMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.sender === 'parent' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs neo-border p-3 ${
                        msg.sender === 'parent'
                          ? 'bg-blue-400 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.sender === 'parent' ? 'text-blue-100' : 'text-gray-600'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="neo-input flex-1"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="neo-button-primary flex items-center gap-2"
                >
                  <Send size={18} />
                  Send
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div whileHover={{ y: -4 }} className="neo-card bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="flex items-start gap-3 mb-3">
            <PhoneCall size={24} className="text-green-600 flex-shrink-0" />
            <h3 className="font-heading font-black text-gray-900">Call Warden</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">+91 9876 543 210</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="neo-button-secondary w-full text-sm"
          >
            Call Now
          </motion.button>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="neo-card bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="flex items-start gap-3 mb-3">
            <Mail size={24} className="text-blue-600 flex-shrink-0" />
            <h3 className="font-heading font-black text-gray-900">Email Support</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">support@hostel.edu</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="neo-button-secondary w-full text-sm"
          >
            Send Email
          </motion.button>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="neo-card bg-gradient-to-br from-orange-50 to-red-50">
          <div className="flex items-start gap-3 mb-3">
            <AlertCircle size={24} className="text-red-600 flex-shrink-0" />
            <h3 className="font-heading font-black text-gray-900">Emergency</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">Call 100 / 112</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="neo-button-outline text-red-600 border-red-300 w-full text-sm"
          >
            Emergency
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Support Tickets */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Support Tickets</h3>

        <div className="space-y-3">
          {supportTickets.map((ticket) => (
            <motion.div
              key={ticket.id}
              whileHover={{ x: 4 }}
              className={`neo-border p-4 flex items-start justify-between ${
                ticket.status === 'Resolved' ? 'bg-green-50' : 'bg-blue-50'
              }`}
            >
              <div>
                <p className="font-bold text-gray-900">{ticket.subject}</p>
                <p className="text-sm text-gray-600 mt-1">Ticket ID: {ticket.id}</p>
                <p className="text-xs text-gray-600">Created: {ticket.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`neo-border px-3 py-1 text-xs font-bold ${
                  ticket.status === 'Resolved'
                    ? 'bg-green-300 text-green-900'
                    : 'bg-blue-300 text-blue-900'
                }`}>
                  {ticket.status}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="p-2 hover:bg-white neo-border rounded"
                >
                  <MessageSquare size={18} className="text-gray-600" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contact Directory */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-blue-50 to-purple-50">
        <h3 className="text-lg font-heading font-black mb-4">Contact Directory</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Warden', contact: '+91 9876 543 210', type: 'Phone' },
            { title: 'Admin', contact: 'admin@hostel.edu', type: 'Email' },
            { title: 'IT Support', contact: 'support@hostel.edu', type: 'Email' },
            { title: 'Security', contact: '+91 9876 543 211', type: 'Phone' },
          ].map((item, idx) => (
            <div key={idx} className="neo-border bg-white p-3 text-center">
              <p className="font-bold text-gray-900 text-sm">{item.title}</p>
              <p className="text-xs text-gray-600 mt-1">{item.type}</p>
              <p className="font-bold text-gray-900 text-xs mt-1">{item.contact}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
