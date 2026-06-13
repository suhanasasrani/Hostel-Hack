import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import postgres from 'postgres';

const __dirname = dirname(fileURLToPath(import.meta.url));
const sqlPath = resolve(__dirname, '../supabase/reset-and-setup.sql');

function loadEnv() {
  const envPath = resolve(__dirname, '../.env.local');
  if (!existsSync(envPath)) return {};
  const env = {};
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) env[m[1].trim()] = m[2].trim();
  }
  return env;
}

const env = { ...loadEnv(), ...process.env };
const databaseUrl = env.DATABASE_URL;

if (!databaseUrl) {
  console.error('Missing DATABASE_URL in .env.local');
  console.error('Get it from Supabase → Settings → Database → Connection string (URI)');
  process.exit(1);
}

const sql = postgres(databaseUrl, { ssl: 'require', prepare: false });
const schema = readFileSync(sqlPath, 'utf8');

console.log('Running reset-and-setup.sql on Supabase Postgres...\n');

try {
  await sql.unsafe(schema);
  console.log('✓ Schema applied successfully');

  const tables = await sql`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema = 'public'
    AND table_name IN ('students','complaints','leave_requests','visitors')
    ORDER BY table_name
  `;
  console.log('Tables:', tables.map((t) => t.table_name).join(', '));

  const [{ count }] = await sql`SELECT COUNT(*)::int as count FROM students`;
  console.log(`Students seeded: ${count}`);
} catch (e) {
  console.error('Migration failed:', e.message);
  process.exit(1);
} finally {
  await sql.end();
}

console.log('\nAdd SUPABASE_SERVICE_ROLE_KEY to .env.local and Vercel, then deploy.');
