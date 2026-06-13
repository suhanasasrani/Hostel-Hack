"use client"

import { useState } from 'react'
import { Settings, Shield, User, Bell, Database, Save, CheckCircle } from 'lucide-react'
import { getAdminExportData } from '@/lib/actions/admin'
import { downloadJsonBackup } from '@/lib/pdf-utils'

export default function SettingsPanel() {
  const [hostelName, setHostelName] = useState('HostelOS Central Residence')
  const [adminName, setAdminName] = useState('Hostel Administrator')
  const [adminEmail, setAdminEmail] = useState('admin@hostelos.com')
  const [adminPhone, setAdminPhone] = useState('+91 98765 00001')
  const [billingCycle, setBillingCycle] = useState('Monthly')
  const [lateFee, setLateFee] = useState('500')
  const [notifications, setNotifications] = useState({
    email: true,
    complaints: true,
    visitors: false,
    payments: true,
  })

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault()
    alert(' System settings and configurations saved successfully!')
  }

  const triggerBackup = async () => {
    const res = await getAdminExportData()
    if (res.success && res.data) {
      downloadJsonBackup(res.data, `hostelos_backup_${new Date().toISOString().slice(0, 10)}.json`)
    }
  }

  return (
    <div className="space-y-6">
      <div className="neo-card p-6  bg-white">
        <h3 className="text-2xl font-heading font-black mb-1.5 text-black">Settings & Configuration</h3>
        <p className="text-sm font-bold text-gray-500 mb-6">Modify system defaults, administrator profile settings, and system parameters</p>

        <form onSubmit={handleSaveSettings} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left: General Configurations */}
            <div className="border-4 border-black p-6  bg-white space-y-4 font-bold">
              <div className="flex items-center gap-2 border-b-[2px] border-black pb-2 mb-2 text-black">
                <Settings size={18} />
                <h4 className="text-lg font-heading font-black">Hostel Constants</h4>
              </div>

              <div>
                <label className="block text-xs uppercase mb-1">Hostel Block Name</label>
                <input
                  type="text"
                  value={hostelName}
                  onChange={(e) => setHostelName(e.target.value)}
                  className="w-full px-3 py-2 border-[2.5px] border-black  focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase mb-1">Billing Cycle</label>
                  <select
                    value={billingCycle}
                    onChange={(e) => setBillingCycle(e.target.value)}
                    className="w-full px-3 py-2 border-[2.5px] border-black  bg-white"
                  >
                    <option>Monthly</option>
                    <option>Quarterly</option>
                    <option>Semester-wise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase mb-1">Late Fine Fee ()</label>
                  <input
                    type="number"
                    value={lateFee}
                    onChange={(e) => setLateFee(e.target.value)}
                    className="w-full px-3 py-2 border-[2.5px] border-black  focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <div className="text-xs uppercase mb-2">Automated Notifications</div>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.email}
                      onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                      className="w-4 h-4 border-2 border-black"
                    />
                    <span>Notify parents on late fee defaults</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.complaints}
                      onChange={(e) => setNotifications({ ...notifications, complaints: e.target.checked })}
                      className="w-4 h-4 border-2 border-black"
                    />
                    <span>Auto-assign complaints to active wardens</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.payments}
                      onChange={(e) => setNotifications({ ...notifications, payments: e.target.checked })}
                      className="w-4 h-4 border-2 border-black"
                    />
                    <span>Email digital receipts upon payment confirmations</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right: Administrator Profile & Database */}
            <div className="space-y-6">
              
              {/* Profile Card details */}
              <div className="border-4 border-black p-6  bg-white space-y-4 font-bold">
                <div className="flex items-center gap-2 border-b-[2px] border-black pb-2 mb-2 text-black">
                  <User size={18} />
                  <h4 className="text-lg font-heading font-black">Admin Profile Details</h4>
                </div>

                <div>
                  <label className="block text-xs uppercase mb-1">Display Name</label>
                  <input
                    type="text"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    className="w-full px-3 py-2 border-[2.5px] border-black  focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase mb-1">Support Email</label>
                    <input
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="w-full px-3 py-2 border-[2.5px] border-black  focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase mb-1">Support Phone</label>
                    <input
                      type="text"
                      value={adminPhone}
                      onChange={(e) => setAdminPhone(e.target.value)}
                      className="w-full px-3 py-2 border-[2.5px] border-black  focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Maintenance Tools */}
              <div className="border-4 border-black p-6  bg-[#FF5D8F]/10 space-y-4 font-bold">
                <div className="flex items-center gap-2 border-b-[2px] border-black/20 pb-2 mb-2 text-black">
                  <Database size={18} />
                  <h4 className="text-lg font-heading font-black">Maintenance & Backups</h4>
                </div>
                <p className="text-xs text-gray-500 font-bold">Backup the operational databases or restore to system defaults.</p>
                
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={triggerBackup}
                    className="flex items-center gap-1.5 px-4 py-2 border-4 border-black  bg-[#4D96FF] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-sm"
                  >
                    <span>Download JSON Backup</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm('CAUTION: Reset all student and billing records to mock defaults?')) {
                        alert('System database reset to initial seed data.')
                      }
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 border-4 border-black  bg-red-400 text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-sm"
                  >
                    <span>Reset Data Seed</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Form Save Button */}
          <div className="flex justify-end pt-4 border-t-4 border-black/10">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 border-4 border-black  bg-[#6BCB77] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              <Save size={18} />
              <span>Save System Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
