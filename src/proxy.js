import { NextResponse } from  'next/server'

const ROLE_ROUTES = {
  admin:   '/admin/dashboard',
  tp:      '/tp/dashboard',
  tc:      '/tc/dashboard',
  trainer: '/trainer/dashboard',
  trainee: '/trainee/dashboard',
}

const ROUTE_ROLE_MAP = {
  '/admin':   'admin',
  '/tp':      'tp',
  '/tc':      'tc',
  '/trainer': 'trainer',
  '/trainee': 'trainee',
}

export default function proxy(request) {
  const { pathname } = request.nextUrl
  const token    = request.cookies.get('auth-token')?.value
  const userRole = request.cookies.get('user-role')?.value

  // 1. Redirect root to register
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/register', request.url))
  }

  const matchedRoute = Object.keys(ROUTE_ROLE_MAP).find(route =>
    pathname.startsWith(route)
  )

  // 2. Protect dashboard routes
  if (matchedRoute) {
    if (!token || !userRole) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    if (userRole !== ROUTE_ROLE_MAP[matchedRoute]) {
      return NextResponse.redirect(new URL(ROLE_ROUTES[userRole], request.url))
    }
  }

  // 3. Redirect away from auth pages if logged in
  if ((pathname === '/login' || pathname === '/register') && token && userRole) {
    return NextResponse.redirect(new URL(ROLE_ROUTES[userRole], request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|assets).*)'],
}
