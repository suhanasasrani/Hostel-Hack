'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '@/components/admin/Sidebar'
import Topbar from '@/components/admin/Topbar'
import StatCard from '@/components/admin/StatCard'
import AIInsights from '@/components/admin/AIInsights'
import QuickActions from '@/components/admin/QuickActions'
import NotificationCenter from '@/components/admin/NotificationCenter'
import StudentTable from '@/components/admin/StudentTable'
import RoomAllocation from '@/components/admin/RoomAllocation'
import FeeManagement from '@/components/admin/FeeManagement'
import ElectricityBilling from '@/components/admin/ElectricityBilling'
import MessManagement from '@/components/admin/MessManagement'
import ReportsPanel from '@/components/admin/ReportsPanel'
import AnalyticsPanel from '@/components/admin/AnalyticsPanel'
import SettingsPanel from '@/components/admin/SettingsPanel'
import AISmartAnalytics from '@/components/ai/AISmartAnalytics'
import AIEntryVerification from '@/components/ai/AIEntryVerification'
import { getAdminStats } from '@/lib/actions/admin'

import {
  Users as UsersIcon,
  Home as HomeIcon,
  AlertCircle as AlertIcon,
  DollarSign as DollarIcon,
  LayoutDashboard,
  Layers,
  CreditCard,
  Menu
} from 'lucide-react'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<string>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false)
  const [currentHostel, setCurrentHostel] = useState<string>('Block A (Boys)')
  const [stats, setStats] = useState({
    totalStudents: 5,
    occupiedRooms: 5,
    vacantRooms: 45,
    pendingComplaints: 0,
    monthlyRevenue: 240000,
    outstandingFees: 0,
  })

  useEffect(() => {
    getAdminStats().then((res) => {
      if (res.success && res.data) setStats(res.data)
    })
  }, [])

  const handleQuickAction = (actionId: string) => {
    switch (actionId) {
      case 'add_student':
        setActiveTab('students')
        break
      case 'allocate_room':
        setActiveTab('rooms')
        break
      case 'generate_fee':
        setActiveTab('fees')
        break
      case 'export_report':
        setActiveTab('reports')
        break
      case 'create_notice':
        const title = prompt('Enter notice headline:')
        if (title) {
          alert(` Notice announcement published: "${title}" successfully!`)
        }
        break
      default:
        break
    }
  }

  // Render content based on current active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Overview Stats Grid  6 cards across on xl, 3 on lg, 2 on sm */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              <StatCard title="Total Students"     value={stats.totalStudents}     color="#A5B4FC" icon={<UsersIcon size={18}  />} />
              <StatCard title="Occupied Rooms"     value={stats.occupiedRooms}     color="#7DD3FC" icon={<HomeIcon  size={18}  />} />
              <StatCard title="Vacant Rooms"       value={stats.vacantRooms}       color="#86EFAC" icon={<HomeIcon  size={18}  />} />
              <StatCard title="Pending Complaints" value={stats.pendingComplaints} color="#FCA5A5" icon={<AlertIcon size={18}  />} />
              <StatCard title="Monthly Revenue"    value={stats.monthlyRevenue.toLocaleString('en-IN')} color="#FCD34D" icon={<DollarIcon size={18} />} />
              <StatCard title="Outstanding Fees"   value={stats.outstandingFees.toLocaleString('en-IN')} color="#C4B5FD" icon={<DollarIcon size={18} />} />
            </div>

            {/* Main widgets  3 equal columns on xl, stacked below */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <AIInsights />
              <QuickActions onActionClick={handleQuickAction} />
              <NotificationCenter />
            </div>
          </div>
        )
      case 'students':
        return <StudentTable />
      case 'rooms':
        return <RoomAllocation />
      case 'fees':
        return <FeeManagement />
      case 'electricity':
        return <ElectricityBilling />
      case 'mess':
        return <MessManagement />
      case 'reports':
        return <ReportsPanel />
      case 'analytics':
        return <AnalyticsPanel />
      case 'ai-analytics':
        return <AISmartAnalytics />
      case 'ai-security':
        return <AIEntryVerification />
      case 'settings':
        return <SettingsPanel />
      default:
        return <div className="text-center text-xl font-bold p-8">Section under development</div>
    }
  }

  return (
    <div className="min-h-screen bg-background text-black font-sans pb-20 md:pb-6">
      {/* Admin Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Top Header Navbar */}
      <Topbar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        currentHostel={currentHostel}
        setCurrentHostel={setCurrentHostel}
      />

      {/* Main Content Area */}
      <main className="mx-auto min-w-0 max-w-[1600px] px-4 pb-20 pt-6 md:px-6 md:pb-6 md:pl-[21.5rem]">
        <div className="min-w-0 space-y-6">
          <div className="mb-4 flex items-center justify-between border-b-4 border-black pb-4">
            <div className="min-w-0">
              <h1 className="dashboard-heading break-words font-heading font-black capitalize tracking-tight">
                <span>{activeTab === 'dashboard' ? 'HostelOS Admin Control' : `${activeTab} Management`}</span>
              </h1>
              <p className="text-gray-500 font-bold mt-1">
                Currently managing <span className="text-black font-black underline">{currentHostel}</span> settings
              </p>
            </div>
          </div>

          {/* Active Tab View Rendering */}
          <div className="pb-8">{renderTabContent()}</div>
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t-4 border-black z-40 md:hidden flex items-center justify-around px-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center p-1.5 transition-colors ${
            activeTab === 'dashboard' ? 'text-[#A5B4FC] scale-110 font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <LayoutDashboard size={20} />
          <span className="text-[10px] mt-0.5">Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('students')}
          className={`flex flex-col items-center justify-center p-1.5 transition-colors ${
            activeTab === 'students' ? 'text-[#86EFAC] scale-110 font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <UsersIcon size={20} />
          <span className="text-[10px] mt-0.5">Students</span>
        </button>

        <button
          onClick={() => setActiveTab('rooms')}
          className={`flex flex-col items-center justify-center p-1.5 transition-colors ${
            activeTab === 'rooms' ? 'text-[#FCD34D] scale-110 font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <Layers size={20} />
          <span className="text-[10px] mt-0.5">Rooms</span>
        </button>

        <button
          onClick={() => setActiveTab('fees')}
          className={`flex flex-col items-center justify-center p-1.5 transition-colors ${
            activeTab === 'fees' ? 'text-[#F9A8D4] scale-110 font-black' : 'text-gray-500 font-bold'
          }`}
        >
          <CreditCard size={20} />
          <span className="text-[10px] mt-0.5">Fees</span>
        </button>

        <button
          onClick={() => setSidebarOpen(true)}
          className="flex flex-col items-center justify-center p-1.5 text-gray-500 hover:text-black transition-colors"
        >
          <Menu size={20} />
          <span className="text-[10px] mt-0.5">More</span>
        </button>
      </div>
    </div>
  )
}
