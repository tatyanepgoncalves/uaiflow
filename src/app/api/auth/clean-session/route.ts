import { cookies } from 'next/headers'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { COOKIE_NAME, COOKIE_STATUS } from '@/lib/axios'

export async function GET(request: NextRequest) {
  const nextParam = request.nextUrl.searchParams.get('next') || '/'
  const safeNext = nextParam.startsWith('/') ? nextParam : '/'

  const redirectUrl = new URL(safeNext, request.url)
  redirectUrl.searchParams.set('reason', 'session-expired')

  const response = NextResponse.redirect(redirectUrl)
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
  cookieStore.delete(COOKIE_STATUS)
  response.cookies.delete({ name: COOKIE_NAME, path: '/' })
  response.cookies.delete({ name: COOKIE_STATUS, path: '/' })

  return response
}
