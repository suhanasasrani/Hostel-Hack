#!/usr/bin/env node
/**
 * Quick check: node scripts/check-supabase.mjs
 * Verifies .env.local and that all required tables exist.
 */
import { createClient } from '@supabase/supabase-js'
import { readFileSync, existsSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envPath = resolve(__dirname, '../.env.local')

function loadEnv() {
  if (!existsSync(envPath)) {
    console.error('Missing .env.local in room-color-redesign-2/')
    process.exit(1)
  }
  const env = {}
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/)
    if (m) env[m[1].trim()] = m[2].trim()
  }
  return env
}

const env = loadEnv()
const url = env.NEXT_PUBLIC_SUPABASE_URL
const key =
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

console.log('URL:', url || '(missing)')
console.log('Key:', key ? `${key.slice(0, 20)}...` : '(missing)')

if (!url || !key) {
  console.error('\nFix .env.local — need NEXT_PUBLIC_SUPABASE_URL and a key (anon or publishable).')
  process.exit(1)
}

if (!url.startsWith('https://') || !url.includes('.supabase.co')) {
  console.error('\nWRONG URL format!')
  console.error('  NEXT_PUBLIC_SUPABASE_URL must be: https://YOUR-PROJECT-REF.supabase.co')
  console.error('  NOT sb_publishable_... (that is a KEY, not a URL)')
  process.exit(1)
}

const sb = createClient(url, key)
const tables = [
  'students',
  'complaints',
  'leave_requests',
  'visitors',
  'gate_passes',
  'room_change_requests',
  'feedback',
]

console.log('\nChecking tables...\n')
let ok = true

for (const table of tables) {
  const { error, count } = await sb.from(table).select('*', { count: 'exact', head: true })
  if (error) {
    console.log(`  ✗ ${table}: ${error.message}`)
    ok = false
  } else {
    console.log(`  ✓ ${table}: exists (${count ?? 0} rows)`)
  }
}

const { data: students } = await sb.from('students').select('id,name,room').limit(1)
if (students?.length) {
  console.log(`\nDemo student: ${students[0].name} (room ${students[0].room})`)
} else if (ok) {
  console.log('\n⚠ Tables exist but no students — run supabase/reset-and-setup.sql')
}

if (!ok) {
  console.log('\n→ Run supabase/reset-and-setup.sql in Supabase SQL Editor')
  process.exit(1)
}

console.log('\nAll good! Student requests will save and show in Warden portal.')
