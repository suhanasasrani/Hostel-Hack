"use client"

import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Zap, DollarSign, TrendingUp, Plus } from 'lucide-react'

type BillRecord = {
  room: string
  units: number
  amount: number
  status: 'Paid' | 'Pending'
}

const INITIAL_BILLS: BillRecord[] = [
  { room: 'Room 101', units: 150, amount: 1200,  status: 'Paid'    },
  { room: 'Room 102', units: 310, amount: 2480,  status: 'Pending' },
  { room: 'Room 103', units:  80, amount:  640,  status: 'Paid'    },
  { room: 'Room 201', units: 420, amount: 3360,  status: 'Pending' },
  { room: 'Room 302', units: 580, amount: 4640,  status: 'Pending' },
  { room: 'Room 405', units:  95, amount:  760,  status: 'Paid'    },
]

const MOCK_TREND = [
  { month: 'Jan', usage: 4200 },
  { month: 'Feb', usage: 4100 },
  { month: 'Mar', usage: 3800 },
  { month: 'Apr', usage: 3900 },
  { month: 'May', usage: 4500 },
  { month: 'Jun', usage: 4800 },
]

export default function ElectricityBilling() {
  const [bills, setBills]           = useState<BillRecord[]>(INITIAL_BILLS)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newRoom, setNewRoom]       = useState('')
  const [newUnits, setNewUnits]     = useState('')

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRoom || !newUnits) return
    const unitsNum = Number(newUnits)
    const amountVal = unitsNum * 8
    setBills([{ room: `Room ${newRoom}`, units: unitsNum, amount: amountVal, status: 'Pending' }, ...bills])
    setNewRoom('')
    setNewUnits('')
    setIsModalOpen(false)
    alert(`Success: Electricity bill of ${amountVal.toLocaleString('en-IN')} generated for Room ${newRoom}!`)
  }

  const toggleStatus = (roomName: string) => {
    setBills(prev =>
      prev.map(b => (b.room === roomName ? { ...b, status: b.status === 'Paid' ? 'Pending' : 'Paid' } : b))
    )
  }

  return (
    <div className="space-y-6">

      {/*  Metric Cards  */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Total Units  pastel yellow */}
        <div className="border-[3.5px] border-black p-5 bg-[#FEF08A]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-black/50 tracking-wider">Total Units</span>
            <Zap size={18} className="text-amber-500" />
          </div>
          <div className="text-3xl font-heading font-black mt-2">26,380 kWh</div>
        </div>

        {/* Total Revenue  pastel mint */}
        <div className="border-[3.5px] border-black p-5 bg-[#BBF7D0]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-black/50 tracking-wider">Total Revenue</span>
            <DollarSign size={18} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-heading font-black mt-2">2,11,040</div>
        </div>

        {/* Highest Consumption  pastel rose */}
        <div className="border-[3.5px] border-black p-5 bg-[#FECACA]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-black/50 tracking-wider">Highest Cons. Room</span>
            <TrendingUp size={18} className="text-rose-400" />
          </div>
          <div className="text-3xl font-heading font-black mt-2">Room B-302</div>
          <div className="text-xs font-bold text-black/60 mt-1">(580 Units)</div>
        </div>

        {/* Lowest Consumption  pastel sky */}
        <div className="border-[3.5px] border-black p-5 bg-[#BAE6FD]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-black/50 tracking-wider">Lowest Cons. Room</span>
            <Zap size={18} className="text-sky-400" />
          </div>
          <div className="text-3xl font-heading font-black mt-2">Room A-103</div>
          <div className="text-xs font-bold text-black/60 mt-1">(80 Units)</div>
        </div>

      </div>

      {/*  Chart + Ledger  */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Trend Chart */}
        <div className="neo-card p-6  bg-white">
          <h4 className="text-xl font-heading font-black mb-4"> Monthly Consumption Trend (kWh)</h4>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#A5B4FC" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#A5B4FC" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold' }} />
                <YAxis stroke="#374151" style={{ fontWeight: 'bold' }} />
                <Tooltip
                  contentStyle={{ border: '3px solid #000', borderRadius: 8, fontWeight: 'bold' }}
                />
                <Area
                  type="monotone"
                  dataKey="usage"
                  stroke="#7C3AED"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorUsage)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ledger Table */}
        <div className="neo-card p-6  bg-white">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-heading font-black"> Room Billing Details</h4>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-xs"
            >
              <Plus size={14} />
              <span>Generate Billing</span>
            </button>
          </div>

          <div className="overflow-x-auto border-4 border-black  max-h-72 overflow-y-auto">
            <table className="w-full border-collapse text-left bg-white font-bold text-sm">
              <thead className="bg-[#F5F3FF] border-b-4 border-black text-black sticky top-0 z-10">
                <tr>
                  <th className="p-3 font-black">Room</th>
                  <th className="p-3 font-black">Units</th>
                  <th className="p-3 font-black">Amount</th>
                  <th className="p-3 font-black">Status</th>
                  <th className="p-3 font-black text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y-[2px] divide-black/10">
                {bills.map((bill, i) => (
                  <tr key={i} className="hover:bg-[#F8F7FF] transition-colors">
                    <td className="p-3">{bill.room}</td>
                    <td className="p-3 font-mono">{bill.units} kWh</td>
                    <td className="p-3">{bill.amount.toLocaleString('en-IN')}</td>
                    <td className="p-3">
                      <span
                        className={`inline-block px-2 py-0.5  border-2 border-black text-[10px] font-black uppercase ${
                          bill.status === 'Paid'
                            ? 'bg-[#BBF7D0] text-emerald-800'
                            : 'bg-[#FECACA] text-rose-800'
                        }`}
                      >
                        {bill.status}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => toggleStatus(bill.room)}
                        className="px-2.5 py-1 border-2 border-black  bg-[#EDE9FE] hover:bg-[#DDD6FE] text-xs font-black shadow-[2px_2px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                      >
                        Toggle Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/*  Generate Bill Modal  */}
      {isModalOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-sm p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold">
            <h4 className="text-2xl font-heading font-black mb-4"> Log Utility Reading</h4>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-black mb-1.5 uppercase">Room Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 302"
                  value={newRoom}
                  onChange={(e) => setNewRoom(e.target.value)}
                  className="w-full px-4 py-2 border-4 border-black  focus:outline-none focus:bg-[#F5F3FF]"
                />
              </div>
              <div>
                <label className="block text-sm font-black mb-1.5 uppercase">Electricity Units (kWh)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 240"
                  value={newUnits}
                  onChange={(e) => setNewUnits(e.target.value)}
                  className="w-full px-4 py-2 border-4 border-black  focus:outline-none focus:bg-[#F5F3FF]"
                />
              </div>
              <div className="text-xs text-gray-500 italic mt-1">Calculated at flat rate of 8 per kWh unit.</div>
              <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t-4 border-black/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border-4 border-black  bg-white hover:bg-gray-100 transition-all cursor-pointer font-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] text-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer font-black"
                >
                  Generate Bill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
