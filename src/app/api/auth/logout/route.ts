import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { COOKIE_NAME, COOKIE_STATUS } from '@/lib/axios'

export async function POST() {
  const cookieStore = await cookies()
  cookieStore.delete({ name: COOKIE_NAME, path: '/' })
  cookieStore.delete({ name: COOKIE_STATUS, path: '/' })

  return NextResponse.json({ ok: true })
}
