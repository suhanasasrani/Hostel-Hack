"use client"

import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts'
import { Coffee, Utensils, Award, DollarSign, Edit, Users, Plus } from 'lucide-react'

type MenuType = {
  breakfast: string
  lunch: string
  snacks: string
  dinner: string
}

type VendorType = {
  name: string
  supply: string
  contact: string
}

type ExpenseType = {
  item: string
  cost: number
  date: string
}

const INITIAL_MENU: MenuType = {
  breakfast: 'Poha, Bread, Butter, Tea/Coffee',
  lunch: 'Dal Makhani, Basmati Rice, Roti, Salad, Curd',
  snacks: 'Samosa, Tea, Biscuits',
  dinner: 'Paneer Tikka, Naan, Dal, Raita, Kheer',
}

const INITIAL_VENDORS: VendorType[] = [
  { name: 'Standard Dairy Solutions',    supply: 'Milk, Butter, Paneer',    contact: '+91 98765 43210' },
  { name: 'Fresh Farms Vegetables',      supply: 'Veggies & Fruits',        contact: '+91 98765 43211' },
  { name: 'Krishna Grocery Wholesalers', supply: 'Rice, Dal, Atta, Spices', contact: '+91 98765 43212' },
]

const INITIAL_EXPENSES: ExpenseType[] = [
  { item: '50kg Basmati Rice',                 cost: 4500, date: '2026-06-12' },
  { item: 'Milk & Paneer (Standard Dairy)',    cost: 8200, date: '2026-06-11' },
  { item: 'Fresh Vegetables (Weekly supply)',  cost: 5600, date: '2026-06-10' },
  { item: 'Cooking Gas Cylinders (5 Refills)', cost: 5250, date: '2026-06-08' },
]

const ATTENDANCE_DATA = [
  { day: 'Mon', breakfast: 380, lunch: 490, dinner: 510 },
  { day: 'Tue', breakfast: 390, lunch: 510, dinner: 520 },
  { day: 'Wed', breakfast: 410, lunch: 550, dinner: 580 },
  { day: 'Thu', breakfast: 405, lunch: 530, dinner: 540 },
  { day: 'Fri', breakfast: 420, lunch: 580, dinner: 610 },
  { day: 'Sat', breakfast: 320, lunch: 380, dinner: 410 },
  { day: 'Sun', breakfast: 280, lunch: 340, dinner: 450 },
]

const CONSUMPTION_DATA = [
  { name: 'Rice & Wheat',      value: 45 },
  { name: 'Veggies & Pulses',  value: 30 },
  { name: 'Dairy Products',    value: 18 },
  { name: 'Gas & Utilities',   value: 7 },
]

const PASTEL_COLORS = ['#FDE68A', '#A5B4FC', '#86EFAC', '#FBCFE8']

const tooltipStyle = {
  border: '3px solid #1a1a2e',
  borderRadius: 10,
  fontWeight: 'bold' as const,
  fontSize: 12,
}

export default function MessManagement() {
  const [menu, setMenu]         = useState<MenuType>(INITIAL_MENU)
  const [vendors, setVendors]   = useState<VendorType[]>(INITIAL_VENDORS)
  const [expenses, setExpenses] = useState<ExpenseType[]>(INITIAL_EXPENSES)

  const [activeModal, setActiveModal] = useState<'menu' | 'vendors' | 'expenses' | null>(null)

  const [expenseItem, setExpenseItem] = useState('')
  const [expenseCost, setExpenseCost] = useState('')

  const [vendorName, setVendorName]       = useState('')
  const [vendorSupply, setVendorSupply]   = useState('')
  const [vendorContact, setVendorContact] = useState('')

  const [tempMenu, setTempMenu] = useState<MenuType>({ ...menu })

  const handleUpdateMenu = (e: React.FormEvent) => {
    e.preventDefault()
    setMenu({ ...tempMenu })
    setActiveModal(null)
    alert(' Today\'s Mess Menu has been updated successfully!')
  }

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault()
    if (!expenseItem || !expenseCost) return
    setExpenses([{ item: expenseItem, cost: Number(expenseCost), date: new Date().toISOString().split('T')[0] }, ...expenses])
    setExpenseItem('')
    setExpenseCost('')
    alert(` Expense tracked: "${expenseItem}" for ${expenseCost}!`)
  }

  const handleAddVendor = (e: React.FormEvent) => {
    e.preventDefault()
    if (!vendorName || !vendorSupply || !vendorContact) return
    setVendors([...vendors, { name: vendorName, supply: vendorSupply, contact: vendorContact }])
    setVendorName('')
    setVendorSupply('')
    setVendorContact('')
    alert(` New vendor "${vendorName}" registered!`)
  }

  return (
    <div className="space-y-6">

      {/*  Metric Cards  */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-[3.5px] border-black p-5 bg-[#FEF08A]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center gap-3">
            <Coffee size={20} className="text-amber-500" />
            <div className="font-heading font-black text-sm uppercase">Breakfast</div>
          </div>
          <div className="text-3xl font-heading font-black mt-2">420 Plates</div>
          <div className="text-xs font-bold text-black/50 mt-1">Expected today</div>
        </div>

        <div className="border-[3.5px] border-black p-5 bg-[#BAE6FD]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center gap-3">
            <Utensils size={20} className="text-sky-500" />
            <div className="font-heading font-black text-sm uppercase">Lunch Count</div>
          </div>
          <div className="text-3xl font-heading font-black mt-2">580 Plates</div>
          <div className="text-xs font-bold text-black/50 mt-1">Expected today</div>
        </div>

        <div className="border-[3.5px] border-black p-5 bg-[#BBF7D0]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center gap-3">
            <Utensils size={20} className="text-emerald-500" />
            <div className="font-heading font-black text-sm uppercase">Dinner Count</div>
          </div>
          <div className="text-3xl font-heading font-black mt-2">610 Plates</div>
          <div className="text-xs font-bold text-black/50 mt-1">Expected today</div>
        </div>

        <div className="border-[3.5px] border-black p-5 bg-[#FBCFE8]  shadow-[4px_4px_0_#111111] text-black">
          <div className="flex items-center gap-3">
            <Award size={20} className="text-pink-400" />
            <div className="font-heading font-black text-sm uppercase">Special Meals</div>
          </div>
          <div className="text-3xl font-heading font-black mt-2">45 Plates</div>
          <div className="text-xs font-bold text-black/50 mt-1">Biryani feast request</div>
        </div>
      </div>

      {/*  Feature Action Bar  */}
      <div className="neo-card p-5  flex flex-wrap gap-4 items-center justify-between">
        <div>
          <h3 className="text-2xl font-heading font-black">Mess Management</h3>
          <p className="text-sm font-bold text-gray-500 mt-1">Log menu items, manage supply vendors, and track food expenses</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => { setTempMenu({ ...menu }); setActiveModal('menu') }}
            className="flex items-center gap-2 px-4 py-2.5 border-4 border-black  bg-[#FDE68A] hover:bg-[#FEF08A] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <Edit size={16} />
            <span>Update Menu</span>
          </button>

          <button
            onClick={() => setActiveModal('vendors')}
            className="flex items-center gap-2 px-4 py-2.5 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <Users size={16} />
            <span>Manage Vendors</span>
          </button>

          <button
            onClick={() => setActiveModal('expenses')}
            className="flex items-center gap-2 px-4 py-2.5 border-4 border-black  bg-[#BAE6FD] hover:bg-[#E0F2FE] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <DollarSign size={16} />
            <span>Track Expenses</span>
          </button>
        </div>
      </div>

      {/*  Charts  */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Attendance Chart */}
        <div className="lg:col-span-2 neo-card p-6  bg-white">
          <h4 className="text-xl font-heading font-black mb-4"> Weekly Meal Attendance Counts</h4>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Bar dataKey="breakfast" fill="#FDE68A" stroke="#1a1a2e" strokeWidth={2} name="Breakfast" radius={[4, 4, 0, 0]} />
                <Bar dataKey="lunch"     fill="#A5B4FC" stroke="#1a1a2e" strokeWidth={2} name="Lunch"     radius={[4, 4, 0, 0]} />
                <Bar dataKey="dinner"    fill="#86EFAC" stroke="#1a1a2e" strokeWidth={2} name="Dinner"    radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Consumption Breakdown Pie */}
        <div className="neo-card p-6  bg-white flex flex-col">
          <h4 className="text-xl font-heading font-black mb-3"> Food Stock Breakdown</h4>
          <div className="h-52 flex items-center justify-center flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CONSUMPTION_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {CONSUMPTION_DATA.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={PASTEL_COLORS[index % PASTEL_COLORS.length]} stroke="#1a1a2e" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-black pt-3 border-t-[2px] border-black/10">
            {CONSUMPTION_DATA.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5  border-[1.5px] border-black flex-shrink-0" style={{ backgroundColor: PASTEL_COLORS[index] }} />
                <span className="truncate">{entry.name} ({entry.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/*  MODALS  */}

      {/* 1. Update Menu */}
      {activeModal === 'menu' && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setActiveModal(null)} />
          <div className="relative w-full max-w-md p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold">
            <h4 className="text-2xl font-heading font-black mb-4"> Update Daily Food Menu</h4>
            <form onSubmit={handleUpdateMenu} className="space-y-4 text-sm">
              {(['breakfast', 'lunch', 'snacks', 'dinner'] as const).map((meal) => (
                <div key={meal}>
                  <label className="block text-xs uppercase font-black mb-1 capitalize">{meal === 'snacks' ? 'Evening Snacks' : meal}</label>
                  <textarea
                    value={tempMenu[meal]}
                    onChange={(e) => setTempMenu({ ...tempMenu, [meal]: e.target.value })}
                    className="w-full px-3 py-2 border-[2.5px] border-black  focus:outline-none focus:bg-[#F5F3FF]"
                    rows={2}
                  />
                </div>
              ))}
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border-4 border-black  bg-white font-black">Cancel</button>
                <button type="submit" className="px-5 py-2 border-4 border-black  bg-[#FDE68A] hover:bg-[#FEF08A] text-black shadow-[4px_4px_0_#111111] font-black">Save Menu</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Manage Vendors */}
      {activeModal === 'vendors' && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setActiveModal(null)} />
          <div className="relative w-full max-w-lg p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold">
            <h4 className="text-2xl font-heading font-black mb-4"> Mess Grocery Vendors</h4>

            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-1">
              {vendors.map((v, i) => (
                <div key={i} className="p-3 border-2 border-black  bg-[#F5F3FF] text-xs">
                  <div className="font-heading font-black text-sm text-black">{v.name}</div>
                  <div className="text-gray-600 mt-1">Supply: <span className="font-black text-black">{v.supply}</span></div>
                  <div className="text-gray-600">Contact: <span className="font-black text-black">{v.contact}</span></div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddVendor} className="border-t-[2.5px] border-black pt-4 space-y-3">
              <div className="text-sm font-black uppercase text-gray-500">Register New Supplier</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <input placeholder="Vendor Name" required value={vendorName} onChange={(e) => setVendorName(e.target.value)} className="px-3 py-2 border-2 border-black  focus:outline-none" />
                <input placeholder="Supply Items" required value={vendorSupply} onChange={(e) => setVendorSupply(e.target.value)} className="px-3 py-2 border-2 border-black  focus:outline-none" />
              </div>
              <input placeholder="Contact Number" required value={vendorContact} onChange={(e) => setVendorContact(e.target.value)} className="w-full px-3 py-2 border-2 border-black  text-xs focus:outline-none" />
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border-4 border-black  bg-white font-black">Close</button>
                <button type="submit" className="px-4 py-2 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] text-black shadow-[4px_4px_0_#111111] font-black">Add Supplier</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Track Expenses */}
      {activeModal === 'expenses' && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setActiveModal(null)} />
          <div className="relative w-full max-w-lg p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold">
            <h4 className="text-2xl font-heading font-black mb-4"> Log Mess Grocery Expense</h4>

            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto pr-1">
              {expenses.map((exp, i) => (
                <div key={i} className="flex justify-between items-center p-2.5 border-2 border-black  bg-white text-sm">
                  <div>
                    <div className="font-black">{exp.item}</div>
                    <div className="text-xs text-gray-500 font-mono">{exp.date}</div>
                  </div>
                  <span className="px-2.5 py-1 border-2 border-black  bg-[#F5F3FF] font-black">
                    {exp.cost.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddExpense} className="border-t-[2.5px] border-black pt-4 space-y-3">
              <div className="text-sm font-black uppercase text-gray-500">Add Log Record</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <input placeholder="Grocery Item / Invoice details" required value={expenseItem} onChange={(e) => setExpenseItem(e.target.value)} className="px-3 py-2 border-2 border-black  focus:outline-none" />
                <input type="number" placeholder="Cost Amount ()" required value={expenseCost} onChange={(e) => setExpenseCost(e.target.value)} className="px-3 py-2 border-2 border-black  focus:outline-none" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border-4 border-black  bg-white font-black">Close</button>
                <button type="submit" className="px-4 py-2 border-4 border-black  bg-[#BAE6FD] hover:bg-[#E0F2FE] text-black shadow-[4px_4px_0_#111111] font-black">Record Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
