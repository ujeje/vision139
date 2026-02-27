import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
            {/* Sidebar (Desktop) / Top Nav (Mobile) */}
            <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col md:fixed sticky top-0 h-auto md:h-full z-50 shrink-0">
                <div className="p-4 md:p-6 border-b border-slate-800 flex justify-between items-center md:block">
                    <Link href="/admin" className="font-bold text-xl text-white tracking-tight flex items-center gap-2">
                        VISION 138
                        <Badge variant="secondary" className="bg-slate-800 text-slate-100 font-bold hover:bg-slate-700">Admin</Badge>
                    </Link>
                    <Link href="/" className="md:hidden text-xs font-bold text-slate-400 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md transition-colors">
                        사용자 뷰 ↗
                    </Link>
                </div>
                <nav className="flex md:flex-col overflow-x-auto md:overflow-visible gap-2 px-4 py-3 md:p-4 border-b border-slate-800 md:border-none shrink-0 md:flex-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    <div className="hidden md:block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4 px-2">
                        게시판 관리
                    </div>
                    <Link href="/admin/notices" className="whitespace-nowrap flex items-center px-4 py-2 md:py-3 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors bg-white/5 md:bg-transparent">
                        공지사항 관리
                    </Link>
                    <div className="hidden md:block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6 px-2">
                        수강 관리
                    </div>
                    <Link href="/admin/teachers" className="whitespace-nowrap flex items-center px-4 py-2 md:py-3 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors bg-white/5 md:bg-transparent">
                        선생님 등록/관리
                    </Link>
                    <Link href="/admin/lectures" className="whitespace-nowrap flex items-center px-4 py-2 md:py-3 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors bg-white/5 md:bg-transparent">
                        원격강의(영상) 관리
                    </Link>
                </nav>
                <div className="hidden md:block p-4 border-t border-slate-800">
                    <Link href="/" className="text-sm text-slate-500 hover:text-white flex items-center justify-center py-2">
                        ← 사용자 웹사이트로
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 md:ml-64 min-h-screen bg-slate-50 w-full overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 py-6 md:py-10 max-w-7xl">
                    {children}
                </div>
            </main>
        </div>
    );
}
