"use client"

import {
  LineChart,
  Line,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts'

import {
  occupancyData,
  revenueData,
  complaintData,
  electricityData,
} from '@/lib/mock-data'

const PASTEL_COLORS = ['#FDE68A', '#A5B4FC', '#86EFAC', '#FCA5A5', '#C4B5FD']

const STUDENT_GROWTH = [
  { month: 'Jan', students: 1800 },
  { month: 'Feb', students: 1950 },
  { month: 'Mar', students: 2100 },
  { month: 'Apr', students: 2200 },
  { month: 'May', students: 2350 },
  { month: 'Jun', students: 2450 },
]

const FEE_COLLECTION_RATE = [
  { name: 'Paid Collections',       value: 80, fill: '#BBF7D0' },
  { name: 'Outstanding Defaulters', value: 20, fill: '#FECACA' },
]

const tooltipStyle = {
  border: '3px solid #1a1a2e',
  borderRadius: 10,
  fontWeight: 'bold' as const,
  fontSize: 12,
}

export default function AnalyticsPanel() {
  return (
    <div className="space-y-6">
      <div className="neo-card p-6  bg-white">
        <h3 className="text-2xl font-heading font-black mb-1.5 text-black">Comprehensive HostelOS Analytics</h3>
        <p className="text-sm font-bold text-gray-500 mb-6">Real-time charts, occupancy trends, billing tracking, and complaint statistics</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* 1. Student Growth */}
          <div className="border-4 border-black p-5  bg-white">
            <h4 className="font-heading font-black text-sm uppercase text-gray-500 mb-4"> Student Registration Growth</h4>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={STUDENT_GROWTH} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#A5B4FC" stopOpacity={0.7} />
                      <stop offset="95%" stopColor="#A5B4FC" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="students" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 2. Occupancy Trend */}
          <div className="border-4 border-black p-5  bg-white">
            <h4 className="font-heading font-black text-sm uppercase text-gray-500 mb-4"> Room Bed Occupancy Rate (%)</h4>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={occupancyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="occupancy" stroke="#10B981" strokeWidth={3} dot={{ fill: '#86EFAC', stroke: '#000', strokeWidth: 2, r: 5 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3. Revenue */}
          <div className="border-4 border-black p-5  bg-white">
            <h4 className="font-heading font-black text-sm uppercase text-gray-500 mb-4"> Monthly Revenue Collections ()</h4>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="revenue" fill="#FDE68A" stroke="#1a1a2e" strokeWidth={2} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 4. Complaint Breakdown */}
          <div className="border-4 border-black p-5  bg-white flex flex-col">
            <h4 className="font-heading font-black text-sm uppercase text-gray-500 mb-3"> Student Complaint Breakdown</h4>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={complaintData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, value }) => `${name}: ${value}%`} labelLine={false} style={{ fontSize: 10, fontWeight: 'bold' }}>
                    {complaintData.map((_entry, idx) => (
                      <Cell key={idx} fill={PASTEL_COLORS[idx % PASTEL_COLORS.length]} stroke="#1a1a2e" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-black mt-3 pt-3 border-t-[2px] border-black/10 sm:grid-cols-3">
              {complaintData.map((entry, idx) => (
                <div key={entry.name} className="flex items-center gap-1.5">
                  <span className="w-3 h-3  border-[1.5px] border-black inline-block flex-shrink-0" style={{ backgroundColor: PASTEL_COLORS[idx % PASTEL_COLORS.length] }} />
                  <span className="truncate">{entry.name} ({entry.value}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Electricity Consumption */}
          <div className="border-4 border-black p-5  bg-white">
            <h4 className="font-heading font-black text-sm uppercase text-gray-500 mb-4"> Electricity Consumption Trend (kWh)</h4>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={electricityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 12 }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="usage" stroke="#F59E0B" strokeWidth={3} dot={{ fill: '#FDE68A', stroke: '#000', strokeWidth: 2, r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 6. Fee Collection Rate */}
          <div className="border-4 border-black p-5  bg-white flex flex-col">
            <h4 className="font-heading font-black text-sm uppercase text-gray-500 mb-3"> Overall Term Fee Collection Rate (%)</h4>
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={FEE_COLLECTION_RATE}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={5}
                  >
                    {FEE_COLLECTION_RATE.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} stroke="#1a1a2e" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-8 text-xs font-black mt-3 pt-3 border-t-[2px] border-black/10">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4  border-[1.5px] border-black bg-[#BBF7D0] inline-block" />
                <span>Paid (80%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4  border-[1.5px] border-black bg-[#FECACA] inline-block" />
                <span>Defaulters (20%)</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
