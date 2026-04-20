import { NextResponse } from 'next/server';

export function middleware(request) {
    const { pathname } = request.nextUrl;
    const userRole = request.cookies.get('user_role')?.value;
    const userSession = request.cookies.get('user_session')?.value;

    console.log(`[Middleware] Path: ${pathname} | Role: ${userRole} | Session: ${userSession}`);

    // =============================================
    // BẢO VỆ ROUTE /admin
    // =============================================
    if (pathname.startsWith('/admin')) {
        // Chưa đăng nhập → về login
        if (!userSession) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        // Đã đăng nhập nhưng không phải admin → về trang chủ
        if (userRole !== 'admin') {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    // =============================================
    // ĐÃ ĐĂNG NHẬP MÀ VÀO /login hoặc /register → redirect đúng trang
    // =============================================
    if ((pathname === '/login' || pathname === '/register') && userSession) {
        if (userRole === 'admin') {
            return NextResponse.redirect(new URL('/admin', request.url));
        }
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin', '/admin/:path*', '/login', '/register'],
};
