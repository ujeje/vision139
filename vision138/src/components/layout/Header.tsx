"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header
            className="fixed top-0 left-0 right-0 w-full z-[100] bg-white/85 backdrop-blur-md border-b border-black/5 shadow-sm"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                width: '100%',
                zIndex: 100,
                transform: 'translateZ(0)',
                WebkitTransform: 'translateZ(0)',
                isolation: 'isolate'
            }}
        >
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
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

                <div className="hidden md:flex gap-4 items-center">
                    <Link href="/login" className="text-[15px] font-semibold text-slate-500 hover:text-primary transition-colors">
                        로그인
                    </Link>
                    <Button asChild className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 rounded-xl px-6 h-11 text-sm font-bold">
                        <Link href="/signup">회원가입</Link>
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-slate-600 hover:text-primary transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav Dropdown Backdrop */}
            {isMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 top-20 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            {/* Mobile Nav Dropdown Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 shadow-2xl flex flex-col py-8 px-6 space-y-6 animate-in slide-in-from-top-4 duration-300 z-50">
                    <Link href="/" className="text-xl font-bold text-slate-800 hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>학원소개</Link>
                    <Link href="/notice" className="text-xl font-bold text-slate-800 hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>공지사항</Link>
                    <Link href="/lectures" className="text-xl font-bold text-slate-800 hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>원격강의</Link>
                    <div className="w-full h-px bg-slate-100 my-2"></div>
                    <div className="flex flex-col gap-3">
                        <Button asChild variant="outline" className="w-full border-slate-200 text-slate-600 rounded-xl h-12 text-base font-bold">
                            <Link href="/login" onClick={() => setIsMenuOpen(false)}>로그인</Link>
                        </Button>
                        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-12 text-base font-bold shadow-lg shadow-primary/20">
                            <Link href="/signup" onClick={() => setIsMenuOpen(false)}>회원가입</Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}
