"use client";

import { usePathname } from "next/navigation";

export default function SiteFooter() {
    const pathname = usePathname();

    // 홈 화면은 자체 스냅 스크롤 컨테이너 내부에 푸터를 렌더링하므로 전역 레이아웃에서는 숨깁니다.
    if (pathname === "/") return null;

    return (
        <footer className="w-full flex flex-col items-center justify-center bg-slate-950 px-6 py-12 md:py-16 border-t border-slate-900 relative overflow-hidden mt-auto">
            <div className="max-w-5xl w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-x-4 gap-y-10 relative z-10">
                <div className="flex flex-col items-start text-left shrink-0">
                    <h2 className="text-xl font-black text-white tracking-tighter mb-4">
                        VISION <span className="text-primary">138</span>
                    </h2>
                    <div className="flex flex-col md:flex-row md:items-center gap-1.5 md:gap-3 text-[12px] md:text-[13px] text-slate-500 font-medium">
                        <span>대표 한기옥</span>
                        <span className="hidden md:inline-block w-px h-3 bg-slate-800"></span>
                        <span className="break-keep tracking-tight">대구 수성구 만촌동 1500. 힐스테이트 만촌역(오) 301동 1806호</span>
                    </div>
                </div>
                <div className="text-[12px] md:text-[13px] text-slate-500 font-medium tracking-wide w-full sm:w-auto text-left sm:text-right">
                    © 2026 <span className="text-slate-400">VISION 138 Academy</span>. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
