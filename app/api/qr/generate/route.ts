import { NextRequest, NextResponse } from 'next/server'

// Simple JWT implementation without external dependencies
// Uses Web Crypto API (available in Next.js Edge/Node)
const SECRET = process.env.QR_JWT_SECRET || 'hostel_os_secret_2026_secure'

function base64url(str: string): string {
  return Buffer.from(str).toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

async function createHmacSignature(data: string, secret: string): Promise<string> {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data))
  return Buffer.from(sig).toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

const STUDENT_DB: Record<string, { name: string; room: string; block: string; photo: string }> = {
  'STU001': { name: 'Aryan Sharma', room: '301-A', block: 'A', photo: 'AS' },
  'STU002': { name: 'Priya Patel', room: '405-B', block: 'B', photo: 'PP' },
  'STU003': { name: 'Karan Malhotra', room: '308-C', block: 'C', photo: 'KM' },
  'STU004': { name: 'Sana Khan', room: '402-D', block: 'D', photo: 'SK' },
  'STU005': { name: 'Rahul Verma', room: '312-A', block: 'A', photo: 'RV' },
  'STU006': { name: 'Anil Gupta', room: '315-B', block: 'B', photo: 'AG' },
  'STU007': { name: 'Amit Sharma', room: '301-A', block: 'A', photo: 'AM' },
  'STU008': { name: 'Neha Singh', room: '210-D', block: 'D', photo: 'NS' },
}

export async function POST(req: NextRequest) {
  try {
    const { studentId, purpose = 'General Entry', validityMinutes = 30 } = await req.json()

    if (!studentId) {
      return NextResponse.json({ error: 'Student ID required' }, { status: 400 })
    }

    const student = STUDENT_DB[studentId]
    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    const now = Math.floor(Date.now() / 1000)
    const expiresAt = now + (validityMinutes * 60)

    const payload = {
      sub: studentId,
      name: student.name,
      room: student.room,
      block: student.block,
      purpose,
      iat: now,
      exp: expiresAt,
      iss: 'hostel-os',
    }

    const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
    const body = base64url(JSON.stringify(payload))
    const signingInput = `${header}.${body}`
    const signature = await createHmacSignature(signingInput, SECRET)
    const token = `${signingInput}.${signature}`

    return NextResponse.json({
      token,
      studentId,
      studentName: student.name,
      room: student.room,
      block: student.block,
      purpose,
      issuedAt: new Date(now * 1000).toISOString(),
      expiresAt: new Date(expiresAt * 1000).toISOString(),
      validityMinutes,
    })
  } catch (error) {
    console.error('QR generate error:', error)
    return NextResponse.json({ error: 'Failed to generate QR token' }, { status: 500 })
  }
}
