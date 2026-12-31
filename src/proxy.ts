import type { NextRequest, ProxyConfig } from 'next/server'
import { NextResponse } from 'next/server'
import { COOKIE_NAME, COOKIE_STATUS } from './lib/axios'

const PUBLIC_ROUTES = [
  { path: '/', whenAuthenticated: 'next' },
  { path: '/cadastrar', whenAuthenticated: 'redirect' },
  { path: '/esqueci-senha', whenAuthenticated: 'redirect' },
] as const

const REDIRECT_WHEN_NOT_AUTHENTICATED = '/'
const REDIRECT_WHEN_AUTHENTICATED = '/dashboard'

const PWA_STATIC_FILES = new Set([
  '/manifest.json',
  '/manifest.webmanifest',
  '/sw.js',
  '/favicon.ico',
  '/icon-192x192.png',
  '/icon-512x512.png',
])

function isJwtExpired(token: string): boolean {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) {
      return true
    }
    const payload = JSON.parse(
      atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))
    ) as { exp?: number }
    if (!payload.exp) {
      return false
    }
    return Date.now() >= payload.exp * 1000
  } catch {
    return true
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (PWA_STATIC_FILES.has(pathname)) {
    return NextResponse.next()
  }

  const authToken = request.cookies.get(COOKIE_NAME)?.value
  const publicRoute = PUBLIC_ROUTES.find((route) => route.path === pathname)

  if (authToken && isJwtExpired(authToken)) {
    const response = publicRoute
      ? NextResponse.next()
      : NextResponse.redirect(
          new URL(REDIRECT_WHEN_NOT_AUTHENTICATED, request.url)
        )
    response.cookies.delete({ name: COOKIE_NAME, path: '/' })
    response.cookies.delete({ name: COOKIE_STATUS, path: '/' })
    return response
  }

  if (!(authToken || publicRoute)) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED
    redirectUrl.searchParams.set('next', pathname)
    return NextResponse.redirect(redirectUrl)
  }

  if (authToken && publicRoute?.whenAuthenticated === 'redirect') {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = REDIRECT_WHEN_AUTHENTICATED
    return NextResponse.redirect(redirectUrl)
  }

  return NextResponse.next()
}

export const config: ProxyConfig = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|manifest\\.json|manifest\\.webmanifest|sw\\.js|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|woff2?|ttf)$).*)',
  ],
}
