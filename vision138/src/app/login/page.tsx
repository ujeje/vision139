"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
    const [userid, setUserid] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!userid || !password) {
            alert("아이디와 비밀번호를 모두 입력해주세요.");
            return;
        }

        alert("일치하는 회원 정보가 없습니다. 아이디와 비밀번호를 다시 확인해주세요.");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4 pb-20 pt-32 md:pt-32">
            <div className="w-full max-w-[440px] animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* 상단 타이틀 */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black tracking-tighter text-slate-800 mb-3">
                        VISION <span className="text-primary">138</span>
                    </h1>
                    <p className="text-slate-500 font-medium tracking-tight">당신의 미래를 위한 프리미엄 학습 솔루션</p>
                </div>

                {/* 로그인 박스 */}
                <div className="bg-white p-10 rounded-[2.5rem] soft-shadow border border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-primary/20 group-hover:bg-primary transition-colors duration-500"></div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 pl-1">ID</label>
                                <Input
                                    id="userid"
                                    type="text"
                                    placeholder="아이디를 입력하세요"
                                    value={userid}
                                    onChange={(e) => setUserid(e.target.value)}
                                    className="h-14 bg-slate-50 border-slate-100 hover:border-primary/30 focus-visible:ring-primary/20 rounded-2xl text-base px-5"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 pl-1">PASSWORD</label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="비밀번호를 입력하세요"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="h-14 bg-slate-50 border-slate-100 hover:border-primary/30 focus-visible:ring-primary/20 rounded-2xl text-base px-5"
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-16 text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20 rounded-2xl mt-4 transition-all active:scale-95">
                            로그인
                        </Button>

                        {/* 하단 링크 */}
                        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-5 pt-6 text-[12px] sm:text-[13px] font-bold text-slate-400 whitespace-nowrap">
                            <Link href="/signup" className="hover:text-primary transition-colors">
                                회원가입
                            </Link>
                            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                            <button type="button" className="hover:text-primary transition-colors" onClick={() => alert("준비 중인 기능입니다.")}>
                                아이디 찾기
                            </button>
                            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                            <button type="button" className="hover:text-primary transition-colors" onClick={() => alert("준비 중인 기능입니다.")}>
                                비밀번호 재설정
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
}
