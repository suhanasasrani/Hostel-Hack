/**
 * Test backend — npm run db:check
 */
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function loadEnv() {
  const envPath = resolve(root, '.env.local');
  if (!existsSync(envPath)) return {};
  const env = {};
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) env[m[1].trim()] = m[2].trim();
  }
  return env;
}

const env = { ...loadEnv(), ...process.env };
const url = env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/rest\/v1\/?$/, '');
const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;

console.log('=== HostelOS Backend Check ===\n');

if (url && serviceKey) {
  console.log('Mode: Supabase (deploy-ready)\n');
  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });

  for (const table of ['students', 'complaints', 'leave_requests', 'visitors', 'gate_passes']) {
    const { error, count } = await sb.from(table).select('*', { count: 'exact', head: true });
    console.log(error ? `  ✗ ${table}: ${error.message}` : `  ✓ ${table}: ${count ?? 0} rows`);
  }

  const testId = crypto.randomUUID();
  const DEMO = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

  const { data: student } = await sb.from('students').select('id').eq('id', DEMO).maybeSingle();
  if (!student) {
    console.log('\n⚠ Demo student missing — will be created on first app request');
  }

  const { error: insertErr } = await sb.from('complaints').insert({
    student_id: DEMO,
    title: 'Health check',
    category: 'General',
    priority: 'low',
    description: 'auto test',
    status: 'open',
  }).select().single();
  if (insertErr) {
    console.log('\n✗ Write test failed:', insertErr.message);
    process.exit(1);
  }
  const inserted = (await sb.from('complaints').select('id').eq('title', 'Health check').order('created_at', { ascending: false }).limit(1).single()).data;
  if (inserted?.id) await sb.from('complaints').delete().eq('id', inserted.id);
  console.log('\n✓ Write test passed — ready for Vercel deploy');
  process.exit(0);
}

if (url && anonKey && !serviceKey) {
  console.log('Mode: Supabase URL found but missing SUPABASE_SERVICE_ROLE_KEY');
  console.log('  → Add service_role key from Supabase → Settings → API → Legacy keys\n');
  const sb = createClient(url, anonKey);
  const { error } = await sb.from('complaints').select('*').limit(1);
  if (error) console.log('  Anon key test:', error.message);
}

console.log('Mode: SQLite (local dev only — NOT for Vercel deploy)\n');
const { execSync } = await import('child_process');
execSync('node scripts/check-sqlite.mjs', { stdio: 'inherit', cwd: root });
