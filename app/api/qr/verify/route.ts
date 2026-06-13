import { NextRequest, NextResponse } from 'next/server'

const SECRET = process.env.QR_JWT_SECRET || 'hostel_os_secret_2026_secure'

async function verifyHmacSignature(data: string, signature: string, secret: string): Promise<boolean> {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
  )
  const sigBuffer = Buffer.from(signature.replace(/-/g, '+').replace(/_/g, '/'), 'base64')
  return crypto.subtle.verify('HMAC', key, sigBuffer, enc.encode(data))
}

// In-memory entry log (simulates DB)
const entryLog: Array<{
  studentId: string; studentName: string; room: string; purpose: string;
  timestamp: string; method: string; status: string;
}> = []

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json()

    if (!token || typeof token !== 'string') {
      return NextResponse.json({ valid: false, error: 'No token provided' }, { status: 400 })
    }

    const parts = token.split('.')
    if (parts.length !== 3) {
      return NextResponse.json({ valid: false, error: 'Invalid token format' })
    }

    const [headerB64, payloadB64, signature] = parts

    // Verify signature
    const signingInput = `${headerB64}.${payloadB64}`
    const isValidSig = await verifyHmacSignature(signingInput, signature, SECRET)

    if (!isValidSig) {
      return NextResponse.json({ valid: false, error: 'Invalid token signature — possible tampering detected' })
    }

    // Decode payload
    const payloadStr = Buffer.from(payloadB64.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf-8')
    const payload = JSON.parse(payloadStr)

    const now = Math.floor(Date.now() / 1000)
    const isExpired = payload.exp && payload.exp < now
    const expiresAt = payload.exp ? new Date(payload.exp * 1000).toISOString() : null
    const issuedAt = payload.iat ? new Date(payload.iat * 1000).toISOString() : null
    const secondsRemaining = payload.exp ? Math.max(0, payload.exp - now) : 0
    const minutesRemaining = Math.floor(secondsRemaining / 60)

    if (isExpired) {
      return NextResponse.json({
        valid: false,
        expired: true,
        studentId: payload.sub,
        studentName: payload.name,
        room: payload.room,
        purpose: payload.purpose,
        expiredAt: expiresAt,
        error: 'QR pass has expired. Student must generate a new pass.',
      })
    }

    // Log the entry
    const logEntry = {
      studentId: payload.sub,
      studentName: payload.name,
      room: payload.room,
      purpose: payload.purpose,
      timestamp: new Date().toISOString(),
      method: 'QR_SCAN',
      status: 'AUTHORIZED',
    }
    entryLog.unshift(logEntry)
    if (entryLog.length > 50) entryLog.pop() // Keep last 50

    return NextResponse.json({
      valid: true,
      expired: false,
      studentId: payload.sub,
      studentName: payload.name,
      room: payload.room,
      block: payload.block,
      purpose: payload.purpose,
      issuedAt,
      expiresAt,
      minutesRemaining,
      issuer: payload.iss,
      entryLogged: true,
    })
  } catch (error) {
    console.error('QR verify error:', error)
    return NextResponse.json({ valid: false, error: 'Token verification failed' }, { status: 500 })
  }
}

// GET endpoint to retrieve entry log
export async function GET() {
  return NextResponse.json({ log: entryLog.slice(0, 20) })
}
