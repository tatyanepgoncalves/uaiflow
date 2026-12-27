import type { NextRequest, ProxyConfig } from 'next/server'
import { NextResponse } from 'next/server'
import { COOKIE_NAME } from './lib/axios'

const PUBLIC_ROUTES = new Set([
  '/',
  '/cadastrar',
  '/esqueci-senha',
  '/redefinir-senha',
  '/entrar',
])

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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Garante que ficheiros de PWA e estáticos nunca sofrem redirect de auth
  if (PWA_STATIC_FILES.has(pathname)) {
    return NextResponse.next()
  }

  const isPublicRoute = PUBLIC_ROUTES.has(pathname)
  const authToken = request.cookies.get(COOKIE_NAME)?.value

  if (!(authToken || isPublicRoute)) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED
    return NextResponse.redirect(redirectUrl)
  }

  if (authToken && isPublicRoute) {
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
