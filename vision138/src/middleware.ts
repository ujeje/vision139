import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    // 관리자 경로에만 이 미들웨어를 적용합니다.
    if (req.nextUrl.pathname.startsWith("/admin")) {
        const basicAuth = req.headers.get("authorization");

        // 환경변수의 어드민 비밀번호를 불러옵니다.
        const expectedPassword = process.env.ADMIN_PASSWORD || "00000000";

        // Authorization 헤더가 올바른 Basic 인증 포맷('admin:비밀번호' Base64 인코딩)인지 확인합니다.
        if (basicAuth) {
            const authValue = basicAuth.split(" ")[1];
            const [user, pwd] = atob(authValue).split(":");

            // ID는 admin, 비밀번호는 지정된 00000000 이면 통과
            if (user === "admin" && pwd === expectedPassword) {
                return NextResponse.next();
            }
        }

        // 인증에 실패하거나 헤더가 없으면 401 Unauthorized(브라우저 기본 팝업)를 반환합니다.
        return new NextResponse("인증이 필요합니다. 올바른 관리자 패스워드를 입력하세요. (ID: admin)", {
            status: 401,
            headers: {
                "WWW-Authenticate": 'Basic realm="Secure Admin Area"',
            },
        });
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};
