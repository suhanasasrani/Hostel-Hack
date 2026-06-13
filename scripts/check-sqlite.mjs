/**
 * SQLite-only check (local fallback)
 */
import Database from 'better-sqlite3'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(path.resolve(__dirname, '..'), 'data', 'hostel.db')

if (!fs.existsSync(dbPath)) {
  console.log('  (no local DB yet — run npm run dev once to create)')
  process.exit(0)
}

const db = new Database(dbPath)
for (const t of ['students', 'complaints', 'leave_requests', 'visitors']) {
  const row = db.prepare(`SELECT COUNT(*) as c FROM ${t}`).get()
  console.log(`  ✓ ${t}: ${row.c} rows (local)`)
}
db.close()
console.log('\n⚠ For Vercel deploy add SUPABASE_SERVICE_ROLE_KEY to use cloud database')
