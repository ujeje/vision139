import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Header() {
    return (
        <header className="fixed top-0 w-full z-50 glass border-b-0">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="font-bold text-2xl tracking-tighter text-slate-800 flex items-center gap-1 group">
                    <span className="bg-primary/10 p-1.5 rounded-lg group-hover:bg-primary/20 transition-colors">VISION</span>
                    <span className="text-primary">138</span>
                </Link>
                <nav className="hidden md:flex gap-10 text-[15px] font-semibold text-slate-500">
                    <Link href="/" className="hover:text-primary transition-colors relative group">
                        학원소개
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                    </Link>
                    <Link href="/notice" className="hover:text-primary transition-colors relative group">
                        공지사항
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                    </Link>
                    <Link href="/lectures" className="hover:text-primary transition-colors relative group">
                        원격강의
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                    </Link>
                </nav>
                <div className="flex gap-4 items-center">
                    <Link href="/login" className="hidden md:inline-flex text-[15px] font-semibold text-slate-500 hover:text-primary transition-colors">
                        로그인
                    </Link>
                    <Button asChild className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 rounded-xl px-6 h-11 text-sm font-bold">
                        <Link href="/signup">회원가입</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
