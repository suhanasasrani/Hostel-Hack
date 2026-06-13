import { NextResponse } from 'next/server'

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`

const HOSTEL_DATA = {
  occupancy: [
    { month: 'Jan', value: 65 }, { month: 'Feb', value: 72 },
    { month: 'Mar', value: 78 }, { month: 'Apr', value: 85 },
    { month: 'May', value: 88 }, { month: 'Jun', value: 92 },
  ],
  complaints: [
    { category: 'Maintenance', count: 45 }, { category: 'Noise', count: 28 },
    { category: 'Cleanliness', count: 18 }, { category: 'Food', count: 12 },
    { category: 'Other', count: 8 },
  ],
  revenue: [380000, 390000, 410000, 420000, 435000, 450000],
  electricity: [4200, 4100, 3800, 3900, 4500, 4800],
  blockOccupancy: { A: 97, B: 89, C: 95, D: 78 },
  studentCount: 486,
  pendingFees: '₹3,10,000',
}

async function getGeminiInsight(prompt: string, apiKey: string): Promise<string> {
  const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.6, maxOutputTokens: 200 }
    }),
  })
  if (!response.ok) return 'Analysis unavailable. Please check API connection.'
  const data = await response.json()
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No insight generated.'
}

export async function GET() {
  const apiKey = process.env.GEMINI_API_KEY

  // Fallback insights if no API key
  const fallbackInsights = {
    occupancyNarrative: "Occupancy has grown steadily from 65% in January to 92% in June — a 41% increase. The hostel is approaching full capacity. Consider activating a waitlist system to manage incoming admissions efficiently.",
    complaintNarrative: "Maintenance issues dominate at 45% of all complaints, followed by Noise (28%). Block A accounts for the highest volume. Recommend deploying a dedicated maintenance crew to Block A for the next 2 weeks.",
    revenueNarrative: "Revenue shows consistent monthly growth, reaching ₹4.5L in June — up 18.4% from January. Fee collection efficiency is at 80%. Target 15 identified defaulters with automated reminders to push collection rate above 90%.",
    electricityNarrative: "Electricity usage dropped from Jan–Mar (summer conservation) but spiked in May–Jun, likely due to AC usage. Room B-302 is an anomaly with unusually high consumption — recommend physical inspection.",
    predictions: [
      "📈 July occupancy predicted to reach 96–98% based on current trend",
      "⚠️ 15 students at high risk of fee delay — automated reminder recommended",
      "🔧 Maintenance complaints expected to peak in monsoon season (July–Aug)",
      "💡 Electricity consumption may hit 5,200 kWh in July if AC usage continues",
      "🏠 Block D has room to absorb 12 new admissions before hitting capacity"
    ],
    alerts: [
      { level: 'critical', message: 'Block A occupancy at 97% — approaching maximum capacity', room: 'Block A' },
      { level: 'warning', message: 'Room B-302 electricity anomaly — 3.2x average consumption', room: 'B-302' },
      { level: 'warning', message: '15 students predicted to delay July fee payment', room: 'Multiple' },
      { level: 'info', message: 'Block D has lowest occupancy (78%) — available for new admissions', room: 'Block D' },
    ]
  }

  if (!apiKey) {
    return NextResponse.json({ ...fallbackInsights, source: 'demo' })
  }

  try {
    const [occupancyNarrative, complaintNarrative, revenueNarrative, electricityNarrative] = await Promise.all([
      getGeminiInsight(
        `You are an AI analyst for a hostel management system in India. Analyze this occupancy data for the past 6 months: ${JSON.stringify(HOSTEL_DATA.occupancy)}. The hostel has ${HOSTEL_DATA.studentCount} students across 4 blocks. Write a 2-3 sentence professional insight about trends and recommendations for the warden. Be specific with numbers.`,
        apiKey
      ),
      getGeminiInsight(
        `Analyze hostel complaint patterns: ${JSON.stringify(HOSTEL_DATA.complaints)}. Block A has the most complaints. Write a 2-3 sentence actionable insight for the hostel admin on what to prioritize and why. Be specific.`,
        apiKey
      ),
      getGeminiInsight(
        `Revenue data for 6 months (Jan-Jun in INR): ${HOSTEL_DATA.revenue.join(', ')}. Outstanding fees: ${HOSTEL_DATA.pendingFees}. Write a 2-3 sentence financial insight with specific growth percentage and recovery recommendations.`,
        apiKey
      ),
      getGeminiInsight(
        `Electricity consumption (kWh) Jan-Jun: ${HOSTEL_DATA.electricity.join(', ')}. Room B-302 has an anomaly. Write a 2-3 sentence insight about energy usage patterns and the anomaly. Include a specific recommendation.`,
        apiKey
      ),
    ])

    return NextResponse.json({
      occupancyNarrative,
      complaintNarrative,
      revenueNarrative,
      electricityNarrative,
      predictions: fallbackInsights.predictions,
      alerts: fallbackInsights.alerts,
      source: 'gemini'
    })
  } catch (error) {
    console.error('Analytics AI error:', error)
    return NextResponse.json({ ...fallbackInsights, source: 'fallback' })
  }
}
