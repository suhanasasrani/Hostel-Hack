import { NextRequest, NextResponse } from 'next/server'

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`

const SYSTEM_CONTEXT = `You are HostelBot AI, an intelligent assistant for HostelOS — a hostel management system in India.
You help wardens, admins and students with hostel operations.

Current hostel data context:
- Total students: 486 across 4 blocks (A, B, C, D)
- Occupied rooms: 243 out of 250 (97.2% occupancy)
- Pending complaints: 14 (Block A has most — 6 complaints)
- Students currently outside: 3 (1 overdue — Karan Malhotra, Room 308)
- Visitors inside: 2 (Ramesh Sharma visiting Room 301, Nida Khan visiting Room 402)
- Pending leave requests: 3
- Monthly revenue: ₹4,50,000 (collected 80%, 20% outstanding)
- Mess attendance up 12% this week
- Room B-302 has high electricity consumption (anomaly detected)
- 15 students predicted to delay fee payment this month

You must:
- Be concise but informative
- Always ground answers in the hostel data above
- When predicting or analyzing, be specific with numbers
- Format responses clearly (use bullet points where helpful)
- Stay focused on hostel management topics
- Be professional and helpful
- Keep responses under 200 words unless asked for detailed analysis`

interface GeminiMessage {
  role: 'user' | 'model'
  parts: Array<{ text: string }>
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()
    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return NextResponse.json({ 
        reply: "HostelBot AI is running in demo mode. API key not configured. Please set GEMINI_API_KEY in .env.local" 
      })
    }

    // Build conversation history for Gemini, skipping the first static bot greeting if we want
    // to ensure the first message is 'user' as required by Gemini. Or we just map correctly.
    // Actually, let's just send the latest user message + history, making sure it alternates.
    // The easiest way is to filter and group, but since we are a simple chatbot:
    const geminiContents: GeminiMessage[] = []
    
    let lastRole = ''
    for (const msg of messages) {
      const role = msg.role === 'user' ? 'user' : 'model'
      // Gemini requires first message to be user, and roles must alternate
      if (geminiContents.length === 0 && role === 'model') continue // Skip initial bot msg
      
      if (role !== lastRole) {
        geminiContents.push({ role, parts: [{ text: msg.text }] })
        lastRole = role
      } else {
        // Append to last message if same role
        geminiContents[geminiContents.length - 1].parts[0].text += '\n\n' + msg.text
      }
    }

    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_CONTEXT }] },
        contents: geminiContents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512,
          topP: 0.9,
        },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
        ]
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('Gemini API error:', err)
      return NextResponse.json({ 
        reply: "I'm having trouble connecting to my AI brain right now. Please try again in a moment! 🔄" 
      })
    }

    const data = await response.json()
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 
      "I couldn't generate a response. Please try rephrasing your question."

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ 
      reply: "Something went wrong on my end. Please try again! 🛠️" 
    }, { status: 500 })
  }
}
