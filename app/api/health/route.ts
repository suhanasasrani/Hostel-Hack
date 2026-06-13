import { NextResponse } from 'next/server';
import { getBackendLabel, getBackendMode } from '@/lib/data';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  const mode = getBackendMode();

  if (mode === 'supabase') {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/rest\/v1\/?$/, '');
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const sb = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await sb.from('students').select('id').limit(1);
    return NextResponse.json({
      ok: !error,
      backend: getBackendLabel(),
      error: error?.message,
    });
  }

  return NextResponse.json({
    ok: true,
    backend: getBackendLabel(),
    warning: 'SQLite only works locally. Add SUPABASE_SERVICE_ROLE_KEY before Vercel deploy.',
  });
}
