import { NextResponse } from 'next/server'

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`

// Simulated real-time capacity data
const CAPACITY_DATA = {
  blocks: [
    { id: 'A', name: 'Block A (Boys)', total: 120, occupied: 117, floor: 4 },
    { id: 'B', name: 'Block B (Girls)', total: 100, occupied: 89, floor: 3 },
    { id: 'C', name: 'Block C (Boys)', total: 130, occupied: 124, floor: 4 },
    { id: 'D', name: 'Block D (Girls)', total: 80, occupied: 62, floor: 3 },
  ],
  floors: [
    { block: 'A', floor: 1, rooms: 30, occupied: 30, capacity: 100 },
    { block: 'A', floor: 2, rooms: 30, occupied: 30, capacity: 100 },
    { block: 'A', floor: 3, rooms: 30, occupied: 29, capacity: 96 },
    { block: 'A', floor: 4, rooms: 30, occupied: 28, capacity: 93 },
    { block: 'B', floor: 1, rooms: 34, occupied: 32, capacity: 94 },
    { block: 'B', floor: 2, rooms: 33, occupied: 31, capacity: 94 },
    { block: 'B', floor: 3, rooms: 33, occupied: 26, capacity: 79 },
    { block: 'C', floor: 1, rooms: 33, occupied: 33, capacity: 100 },
    { block: 'C', floor: 2, rooms: 33, occupied: 33, capacity: 100 },
    { block: 'C', floor: 3, rooms: 32, occupied: 30, capacity: 94 },
    { block: 'C', floor: 4, rooms: 32, occupied: 28, capacity: 88 },
    { block: 'D', floor: 1, rooms: 27, occupied: 24, capacity: 89 },
    { block: 'D', floor: 2, rooms: 26, occupied: 21, capacity: 81 },
    { block: 'D', floor: 3, rooms: 27, occupied: 17, capacity: 63 },
  ],
  totalCapacity: 430,
  totalOccupied: 392,
  timestamp: new Date().toISOString(),
}

function getAlertLevel(percentage: number): 'critical' | 'warning' | 'normal' {
  if (percentage >= 98) return 'critical'
  if (percentage >= 90) return 'warning'
  return 'normal'
}

export async function GET() {
  const apiKey = process.env.GEMINI_API_KEY
  const overallOccupancy = Math.round((CAPACITY_DATA.totalOccupied / CAPACITY_DATA.totalCapacity) * 100)

  const blocksWithAlerts = CAPACITY_DATA.blocks.map(b => ({
    ...b,
    percentage: Math.round((b.occupied / b.total) * 100),
    alertLevel: getAlertLevel(Math.round((b.occupied / b.total) * 100)),
    available: b.total - b.occupied,
  }))

  const criticalBlocks = blocksWithAlerts.filter(b => b.alertLevel === 'critical')
  const warningBlocks = blocksWithAlerts.filter(b => b.alertLevel === 'warning')

  let aiRecommendation = `Overall hostel occupancy is at ${overallOccupancy}%. Block A and C are at critical capacity (97-100%). Recommend: (1) Place 5 students from Block A waitlist to Block D which has 18 available beds. (2) Set up overflow protocol for Block C. (3) Send capacity alert to admin and management. Block D (${blocksWithAlerts.find(b=>b.id==='D')?.percentage}% occupied) has most availability.`

  if (apiKey) {
    try {
      const prompt = `You are a hostel capacity management AI. Current data:
- Overall occupancy: ${overallOccupancy}% (${CAPACITY_DATA.totalOccupied}/${CAPACITY_DATA.totalCapacity} beds)
- Block A: ${blocksWithAlerts[0].percentage}% (${blocksWithAlerts[0].available} beds free)
- Block B: ${blocksWithAlerts[1].percentage}% (${blocksWithAlerts[1].available} beds free)  
- Block C: ${blocksWithAlerts[2].percentage}% (${blocksWithAlerts[2].available} beds free)
- Block D: ${blocksWithAlerts[3].percentage}% (${blocksWithAlerts[3].available} beds free)

Critical blocks: ${criticalBlocks.map(b=>b.name).join(', ') || 'None'}
Warning blocks: ${warningBlocks.map(b=>b.name).join(', ') || 'None'}

Provide a 3-4 sentence crowd management recommendation for the warden. Be specific about which blocks to move students from/to, and include any safety or operational advice. Focus on immediate actions.`

      const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.5, maxOutputTokens: 200 }
        }),
      })
      if (response.ok) {
        const data = await response.json()
        aiRecommendation = data?.candidates?.[0]?.content?.parts?.[0]?.text || aiRecommendation
      }
    } catch (e) {
      console.error('Crowd alert AI error:', e)
    }
  }

  return NextResponse.json({
    overall: {
      percentage: overallOccupancy,
      occupied: CAPACITY_DATA.totalOccupied,
      total: CAPACITY_DATA.totalCapacity,
      alertLevel: getAlertLevel(overallOccupancy),
    },
    blocks: blocksWithAlerts,
    floors: CAPACITY_DATA.floors,
    aiRecommendation,
    criticalCount: criticalBlocks.length,
    warningCount: warningBlocks.length,
    timestamp: CAPACITY_DATA.timestamp,
    source: apiKey ? 'gemini' : 'demo',
  })
}
