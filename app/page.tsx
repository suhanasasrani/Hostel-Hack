'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, Building2, Users, ShieldCheck, User,
  Zap, MessageSquare, DollarSign, MapPin, AlertCircle, QrCode,
  BarChart3, Wifi, Lock, Brain, Star, ChevronDown,
  Home, Coffee, CalendarCheck, FileText, Bell, Menu, X
} from 'lucide-react'
import Link from 'next/link'
import { useRef, useState } from 'react'

/* ── Shared colours matching site palette ── */
const PORTALS = [
  {
    role: 'Student',
    icon: User,
    color: 'bg-blue-100',
    accent: 'border-blue-400',
    tag: 'bg-blue-200',
    href: '/dashboard/student',
    desc: 'Manage your room, fees, complaints, leave, mess & visitors — all in one place.',
    features: ['Room Dashboard', 'Fee Tracker', 'Complaint Filing', 'Leave Requests', 'Visitor Passes', 'Mess Menu'],
  },
  {
    role: 'Parent',
    icon: Home,
    color: 'bg-purple-100',
    accent: 'border-purple-400',
    tag: 'bg-purple-200',
    href: '/dashboard/parent',
    desc: "Stay connected with your child's hostel life — real-time updates, fees, attendance & safety.",
    features: ['Ward Overview', 'Fee Status', 'Attendance', 'Visitor Log', 'Leave Alerts', 'Emergency SOS'],
  },
  {
    role: 'Admin',
    icon: BarChart3,
    color: 'bg-amber-100',
    accent: 'border-amber-400',
    tag: 'bg-amber-200',
    href: '/dashboard/admin',
    desc: 'Full hostel operations: student records, room allocation, billing, analytics and reports.',
    features: ['Student Management', 'Room Allocation', 'Fee Management', 'Electricity Billing', 'Analytics', 'Reports'],
  },
  {
    role: 'Warden',
    icon: ShieldCheck,
    color: 'bg-green-100',
    accent: 'border-green-400',
    tag: 'bg-green-200',
    href: '/dashboard/warden',
    desc: 'Monitor discipline, complaints, gate passes, visitors and emergency incidents in real-time.',
    features: ['Complaint Mgmt', 'Gate Pass', 'Leave Approval', 'Visitor Monitor', 'Incident Reports', 'AI Assistant'],
  },
]

const FEATURES = [
  { icon: Brain,         title: 'AI Room Matching',       desc: 'Compatibility quiz-based smart roommate allocation algorithm.',         color: 'bg-yellow-50' },
  { icon: QrCode,        title: 'QR Gate Pass System',    desc: 'Instant visitor QR codes with real-time warden approval.',               color: 'bg-blue-50'   },
  { icon: MessageSquare, title: 'Smart Complaints',       desc: 'Auto-categorised complaints routed to the right person instantly.',      color: 'bg-purple-50' },
  { icon: DollarSign,    title: 'Integrated Billing',     desc: 'Hostel fees + electricity + mess on one transparent invoice.',           color: 'bg-green-50'  },
  { icon: Zap,           title: 'Electricity Monitoring', desc: 'Real-time per-room consumption tracking and anomaly alerts.',           color: 'bg-orange-50' },
  { icon: MapPin,        title: 'Visitor Tracking',       desc: 'Check-in/out log, photo capture and parent notifications.',             color: 'bg-red-50'    },
  { icon: Coffee,        title: 'Mess Management',        desc: 'Weekly menu planning, meal booking and inventory control.',              color: 'bg-amber-50'  },
  { icon: CalendarCheck, title: 'Leave Workflows',        desc: 'Digital leave requests with multi-level approval and tracking.',        color: 'bg-teal-50'   },
  { icon: BarChart3,     title: 'Occupancy Analytics',    desc: 'Live dashboards and reports for data-driven hostel decisions.',         color: 'bg-slate-50'  },
  { icon: ShieldCheck,   title: 'Emergency Alerts',       desc: 'SOS button, incident reporting and 24/7 warden notifications.',         color: 'bg-rose-50'   },
  { icon: Wifi,          title: 'Real-Time Sync',         desc: 'All portals stay in sync — no refresh needed, ever.',                  color: 'bg-cyan-50'   },
  { icon: FileText,      title: 'One-Click Reports',      desc: 'PDF exports for fees, occupancy, complaints and electricity.',          color: 'bg-lime-50'   },
]

const STATS = [
  { number: '5,000+', label: 'Students Managed',        bg: 'bg-yellow-300' },
  { number: '98%',    label: 'Complaint Resolution',    bg: 'bg-blue-200'   },
  { number: '4',      label: 'Portals in One System',   bg: 'bg-green-200'  },
  { number: '24/7',   label: 'AI-Powered Monitoring',   bg: 'bg-pink-200'   },
]

const TESTIMONIALS = [
  { name: 'Dr. Renu Mehta',    role: 'Hostel Warden, IIT Delhi',      text: 'HostelOS cut our paperwork by 70%. Complaint resolution went from days to hours.',    rating: 5 },
  { name: 'Amit Sharma',       role: 'Student, 2nd Year CS',           text: 'I can submit leave, check fees and book a visitor pass without visiting the office.',  rating: 5 },
  { name: 'Rajesh Malhotra',   role: 'Hostel Administrator, NIT Pune', text: 'The analytics dashboard gave us insights we never had. Electricity bills dropped 30%.', rating: 5 },
]

export default function LandingPage() {
  const [activePortal, setActivePortal] = useState(0)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <div className="min-h-screen bg-[#F5F3F0] overflow-x-hidden font-sans">

      {/* ══ NAVBAR ══════════════════════════════════════════════ */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b-4 border-black bg-white px-4 py-4 shadow-[0_4px_0_#111] md:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border-2 border-black bg-black">
            <Building2 size={22} className="text-yellow-300" />
          </div>
          <span className="font-heading text-xl font-black tracking-tight md:text-2xl">HOSTELOS</span>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          {['Features', 'Portals', 'Stats', 'Testimonials'].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-bold text-gray-600 transition-colors hover:text-black"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="border-4 border-black bg-white p-2 shadow-[2px_2px_0_#111] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link
            href="/login"
            className="border-4 border-black bg-white px-3 py-2 text-xs font-bold shadow-[3px_3px_0_#111] transition-all hover:bg-gray-50 hover:shadow-[5px_5px_0_#111] sm:px-4 sm:text-sm"
          >
            Log In
          </Link>
          <Link
            href="/login"
            className="border-4 border-black bg-yellow-300 px-4 py-2 text-xs font-bold text-black shadow-[4px_4px_0_#111] transition-all hover:bg-yellow-200 hover:shadow-[6px_6px_0_#111] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Get Started <ArrowRight className="ml-1 inline" size={15} />
          </Link>
        </div>
      </nav>

      {mobileNavOpen && (
        <div className="sticky top-[73px] z-40 border-b-4 border-black bg-white px-4 py-4 shadow-[0_4px_0_#111] md:hidden">
          <div className="flex flex-col gap-3">
            {['Features', 'Portals', 'Stats', 'Testimonials'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileNavOpen(false)}
                className="border-4 border-black bg-white px-4 py-3 text-sm font-bold shadow-[3px_3px_0_#111]"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* ══ HERO ════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative mx-auto max-w-7xl overflow-hidden px-4 pt-12 pb-0 sm:px-6 md:px-12 md:pt-20">
        <motion.div style={{ y: heroY }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 border-4 border-black bg-yellow-300 shadow-[4px_4px_0_#111]"
          >
            <Zap size={16} className="text-black" />
            <span className="font-black text-sm uppercase tracking-widest">AI-Powered Hostel OS</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-black leading-[1.0] mb-6 max-w-5xl"
          >
            Run Your Entire Hostel{' '}
            <span className="inline-block bg-yellow-300 px-3 border-4 border-black shadow-[6px_6px_0_#111] rotate-[-0.5deg]">
              From One
            </span>{' '}
            Dashboard
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 font-bold mb-8 max-w-2xl"
          >
            The smart operating system for modern student housing. Students, Parents, Wardens and Admins — all in sync, all the time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <Link href="/login" className="inline-flex items-center gap-2 font-black px-8 py-4 border-4 border-black bg-black text-white shadow-[6px_6px_0_#FFD93D] hover:shadow-[8px_8px_0_#FFD93D] transition-all text-base">
              Start Free Trial <ArrowRight size={18} />
            </Link>
            <a href="#portals" className="inline-flex items-center gap-2 font-black px-8 py-4 border-4 border-black bg-white text-black shadow-[6px_6px_0_#111] hover:shadow-[8px_8px_0_#111] transition-all text-base">
              Explore Portals <ChevronDown size={18} />
            </a>
          </motion.div>

          {/* Hero visual — mock portal strip */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="border-4 border-black shadow-[12px_12px_0_#111] overflow-hidden"
          >
            {/* fake topbar */}
            <div className="bg-black flex items-center justify-between px-5 py-3 border-b-4 border-black">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-400 border border-black" />
                <div className="w-3 h-3 bg-yellow-300 border border-black" />
                <div className="w-3 h-3 bg-green-400 border border-black" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white/10 border border-white/20 rounded-none px-4 py-1 text-white/60 text-xs font-mono text-center">
                  hostelos.app/dashboard/student
                </div>
              </div>
              <Bell size={16} className="text-yellow-300" />
            </div>

            {/* fake dashboard preview */}
            <div className="hidden min-h-[280px] bg-[#F5F3F0] md:grid md:grid-cols-4">
              {/* sidebar */}
              <div className="col-span-1 bg-white border-r-4 border-black p-4 flex flex-col gap-3">
                <div className="font-heading font-black text-lg mb-2">HOSTELOS</div>
                {['Dashboard','My Room','Fees & Bills','Complaints','Leave','Visitors','Mess'].map((item, i) => (
                  <div key={i} className={`px-3 py-2 border-2 border-black text-xs font-bold ${i === 0 ? 'bg-yellow-300' : 'bg-white hover:bg-gray-50'}`}>
                    {item}
                  </div>
                ))}
              </div>

              {/* main area */}
              <div className="col-span-3 p-5 space-y-4">
                <div className="border-4 border-black bg-gradient-to-r from-blue-100 to-slate-100 p-4">
                  <div className="font-heading font-black text-xl sm:text-2xl">Welcome back, Amit</div>
                  <div className="text-xs text-gray-600 font-bold mt-1">Room 301-A &nbsp;·&nbsp; Floor 3 &nbsp;·&nbsp; Status: Active</div>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: 'Room', val: '301-A', bg: 'bg-blue-50' },
                    { label: 'Fee', val: 'Paid', bg: 'bg-green-50' },
                    { label: 'Complaints', val: '2', bg: 'bg-red-50' },
                    { label: 'Leaves', val: '1', bg: 'bg-orange-50' },
                  ].map((c, i) => (
                    <div key={i} className={`${c.bg} border-4 border-black p-3`}>
                      <div className="text-[10px] font-black uppercase text-gray-400">{c.label}</div>
                      <div className="font-heading font-black text-xl">{c.val}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="border-4 border-black bg-white p-3">
                    <div className="font-black text-sm mb-2 border-b-2 border-black pb-1">Recent Activity</div>
                    {['Fee Paid — Success','Leave Approved','Complaint Filed'].map((a, i) => (
                      <div key={i} className="text-xs text-gray-600 font-bold py-1 border-b border-gray-100">{a}</div>
                    ))}
                  </div>
                  <div className="border-4 border-black bg-pink-50 p-3">
                    <div className="font-black text-sm mb-2 border-b-2 border-black pb-1">Notifications</div>
                    {['Hostel fest registration open','Maintenance Saturday 10 AM'].map((n, i) => (
                      <div key={i} className="text-xs text-gray-600 font-bold py-1 border-b border-pink-100">{n}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ══ STATS BAR ═══════════════════════════════════════════ */}
      <section id="stats" className="bg-black border-y-4 border-black mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className={`${s.bg} border-r-4 border-black last:border-r-0 p-8 text-center`}
            >
              <div className="text-4xl md:text-5xl font-heading font-black text-black">{s.number}</div>
              <div className="text-sm font-bold text-gray-700 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ PORTALS ═════════════════════════════════════════════ */}
      <section id="portals" className="px-6 md:px-12 py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-14 text-center"
        >
          <div className="inline-block px-4 py-1 bg-black text-yellow-300 font-black text-xs uppercase tracking-widest border-4 border-black mb-4">4 Portals</div>
          <h2 className="text-4xl md:text-6xl font-heading font-black">One System. Every Role.</h2>
          <p className="text-gray-500 font-bold mt-3 text-lg">Each portal is crafted for its user — nothing more, nothing less.</p>
        </motion.div>

        {/* Tab selector */}
        <div className="mb-0 grid grid-cols-2 border-4 border-black shadow-[6px_6px_0_#111] sm:flex sm:flex-wrap [&>button:nth-child(2n)]:border-r-0 sm:[&>button:nth-child(2n)]:border-r-4 [&>button:nth-child(n+3)]:border-b-0 sm:[&>button:nth-child(n+3)]:border-b-4">
          {PORTALS.map((p, i) => {
            const Icon = p.icon
            return (
              <button
                key={i}
                onClick={() => setActivePortal(i)}
                className={`flex items-center justify-center gap-2 border-b-4 border-r-4 border-black px-3 py-3 font-heading text-xs font-black transition-all last:border-r-0 sm:flex-1 sm:px-4 sm:py-4 sm:text-sm ${
                  activePortal === i ? `${p.color} text-black` : 'bg-white text-gray-400 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                {p.role}
              </button>
            )
          })}
        </div>

        {/* Portal card */}
        {PORTALS.map((p, i) => {
          const Icon = p.icon
          return i === activePortal ? (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`border-4 border-t-0 border-black shadow-[8px_8px_0_#111] ${p.color} p-8`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className={`inline-flex items-center gap-2 px-3 py-1 ${p.tag} border-2 border-black font-black text-xs uppercase tracking-widest mb-4`}>
                    <Icon size={14} /> {p.role} Portal
                  </div>
                  <h3 className="text-3xl font-heading font-black mb-3">
                    {p.role === 'Student' && 'Your hostel life, simplified.'}
                    {p.role === 'Parent'  && 'Stay close, wherever you are.'}
                    {p.role === 'Admin'   && 'Total control, zero chaos.'}
                    {p.role === 'Warden' && 'Monitor. Manage. Respond.'}
                  </h3>
                  <p className="text-gray-700 font-bold leading-relaxed mb-6">{p.desc}</p>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-2 font-black px-6 py-3 border-4 border-black bg-black text-white shadow-[4px_4px_0_#FFD93D] hover:shadow-[6px_6px_0_#FFD93D] transition-all"
                  >
                    Open {p.role} Portal <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {p.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-2 p-3 bg-white border-4 border-black shadow-[3px_3px_0_#111]">
                      <div className="w-2 h-2 bg-black flex-shrink-0" />
                      <span className="font-bold text-sm text-gray-800">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null
        })}
      </section>

      {/* ══ FEATURES ════════════════════════════════════════════ */}
      <section id="features" className="bg-black px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="mb-14 text-center"
          >
            <div className="inline-block px-4 py-1 bg-yellow-300 text-black font-black text-xs uppercase tracking-widest border-4 border-yellow-300 mb-4">Features</div>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-white">Powerful Tools.</h2>
            <p className="text-gray-400 font-bold mt-3 text-lg">Built for every person involved in hostel management.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i % 3) * 0.08 }} viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.15 } }}
                  className={`${f.color} border-4 border-white/20 p-6 shadow-[4px_4px_0_#FFD93D] hover:shadow-[8px_8px_0_#FFD93D] transition-all cursor-default`}
                >
                  <div className="w-11 h-11 bg-black border-2 border-black flex items-center justify-center mb-4">
                    <Icon size={22} className="text-yellow-300" />
                  </div>
                  <h3 className="font-heading font-black text-gray-900 text-lg mb-1">{f.title}</h3>
                  <p className="text-gray-600 text-sm font-bold leading-relaxed">{f.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ════════════════════════════════════════ */}
      <section id="testimonials" className="px-6 md:px-12 py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mb-14 text-center"
        >
          <div className="inline-block px-4 py-1 bg-black text-yellow-300 font-black text-xs uppercase tracking-widest border-4 border-black mb-4">Testimonials</div>
          <h2 className="text-4xl md:text-6xl font-heading font-black">Loved by Everyone.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              whileHover={{ rotate: i % 2 === 0 ? -0.5 : 0.5, transition: { duration: 0.2 } }}
              className={`border-4 border-black p-6 shadow-[6px_6px_0_#111] ${
                i === 0 ? 'bg-yellow-50' : i === 1 ? 'bg-blue-50' : 'bg-green-50'
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 font-bold leading-relaxed mb-6 text-sm">"{t.text}"</p>
              <div className="border-t-4 border-black pt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-black border-2 border-black flex items-center justify-center">
                  <span className="text-yellow-300 font-heading font-black text-sm">{t.name[0]}</span>
                </div>
                <div>
                  <div className="font-heading font-black text-sm text-black">{t.name}</div>
                  <div className="text-xs text-gray-500 font-bold">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ CTA ═════════════════════════════════════════════════ */}
      <section className="mx-6 md:mx-12 mb-20 border-4 border-black shadow-[10px_10px_0_#111] bg-yellow-300 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-10 md:p-16">
            <div className="inline-block px-3 py-1 bg-black text-yellow-300 font-black text-xs uppercase tracking-widest border-2 border-black mb-6">Ready to Begin?</div>
            <h2 className="text-4xl md:text-5xl font-heading font-black leading-tight mb-4">
              Transform Your Hostel Today.
            </h2>
            <p className="font-bold text-gray-800 mb-8 text-base leading-relaxed">
              Join HostelOS — the all-in-one platform that brings students, parents, wardens and admins into perfect sync.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/login" className="inline-flex items-center gap-2 font-black px-8 py-4 border-4 border-black bg-black text-yellow-300 shadow-[4px_4px_0_#555] hover:shadow-[6px_6px_0_#555] transition-all">
                Student Login <ArrowRight size={16} />
              </Link>
              <Link href="/login/admin" className="inline-flex items-center gap-2 font-black px-8 py-4 border-4 border-black bg-white text-black shadow-[4px_4px_0_#555] hover:shadow-[6px_6px_0_#555] transition-all">
                Admin / Warden Login
              </Link>
            </div>
          </div>

          {/* Right: quick portal links */}
          <div className="border-t-4 md:border-t-0 md:border-l-4 border-black bg-black p-10 md:p-16 flex flex-col justify-center gap-4">
            <p className="font-heading font-black text-yellow-300 text-sm uppercase tracking-widest mb-2">Jump to a Portal</p>
            {PORTALS.map((p, i) => {
              const Icon = p.icon
              return (
                <Link
                  key={i}
                  href={p.href}
                  className={`flex items-center justify-between px-5 py-3.5 border-4 border-white/20 ${p.color} text-black font-black shadow-[3px_3px_0_#FFD93D] hover:shadow-[5px_5px_0_#FFD93D] hover:-translate-y-0.5 transition-all`}
                >
                  <span className="flex items-center gap-2 text-sm"><Icon size={16} /> {p.role} Portal</span>
                  <ArrowRight size={14} />
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══════════════════════════════════════════════ */}
      <footer className="border-t-4 border-black bg-white px-6 md:px-12 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black flex items-center justify-center border-2 border-black">
              <Building2 size={18} className="text-yellow-300" />
            </div>
            <span className="font-heading font-black text-xl">HOSTELOS</span>
          </div>
          <p className="text-sm font-bold text-gray-500 text-center">
            AI-Powered Smart Hostel Management &nbsp;·&nbsp; Built for the future of student housing &nbsp;·&nbsp; 2026
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <Link href="/login"       className="text-sm font-black text-gray-600 hover:text-black transition-colors">Student</Link>
            <Link href="/dashboard/parent"  className="text-sm font-black text-gray-600 hover:text-black transition-colors">Parent</Link>
            <Link href="/login/admin" className="text-sm font-black text-gray-600 hover:text-black transition-colors">Admin</Link>
            <Link href="/dashboard/warden" className="text-sm font-black text-gray-600 hover:text-black transition-colors">Warden</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
