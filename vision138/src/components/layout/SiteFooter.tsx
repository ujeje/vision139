"use client";

import { usePathname } from "next/navigation";

export default function SiteFooter() {
    const pathname = usePathname();

    // 홈 화면은 자체 스냅 스크롤 컨테이너 내부에 푸터를 렌더링하므로 전역 레이아웃에서는 숨깁니다.
    if (pathname === "/") return null;

    return (
        <footer className="bg-slate-900 text-slate-400 py-12 text-center text-sm">
            <p>© 2024 VISION 138 Academy. All rights reserved.</p>
            <p className="mt-2">대표자: 한기옥 | 대구 수성구 만촌동 1500. 힐스테이트 만촌역 301동 1806호</p>
        </footer>
    );
}
