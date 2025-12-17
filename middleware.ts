import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Pengguna belum login dan ingin akses /dashboard maka redirect ke /login
  if (!user && request.nextUrl.pathname === '/dashboard') {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Pengguna sudah login tapi ingin akses /login lagi maka akan redirect ke /dashboard
  // Kecuali jika ada parameter success (dari register) atau error
  if (user && request.nextUrl.pathname === '/login') {
    const hasSuccessParam = request.nextUrl.searchParams.has('success')
    const hasErrorParam = request.nextUrl.searchParams.has('error')
    
    if (!hasSuccessParam && !hasErrorParam) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}