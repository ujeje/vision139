"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="h-[calc(100vh-4rem)] overflow-y-scroll snap-y snap-mandatory scroll-smooth pb-16">
      {/* Hero Section */}
      <section className="h-[calc(100vh-4rem)] snap-start flex flex-col items-center justify-center text-center px-4 pastel-gradient relative">
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6 tracking-wide">Premium Academy</span>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter text-slate-900 leading-[1.1]">
            VISION <span className="text-primary font-black">138</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium mb-10 text-slate-600 max-w-2xl mx-auto leading-relaxed">
            한계를 넘어서는 성적 곡선,
            <br />
            <span className="text-slate-900 font-bold decoration-primary/30 decoration-8 underline-offset-4 underline">결과로 증명하는 프리미엄 원격 학원</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-white text-lg px-10 py-7 rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 font-bold">
              <Link href="/lectures">지금 강의 시작하기</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-white/50 backdrop-blur-sm border-white/50 text-slate-600 text-lg px-10 py-7 rounded-2xl hover:bg-white transition-all font-bold">
              <Link href="/notice">학원 소식 보기</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section 1 */}
      <section className="h-full snap-start flex flex-col items-center justify-center px-4 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div className="text-left space-y-6">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">Curriculum Focus</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              고등 내신과 수능,<br /><span className="text-primary">두 마리 토끼</span>를 잡는 법
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              학교별 출제 경향을 완벽 분석한 내신 대비부터,<br />
              수능의 본질을 꿰뚫는 실전 사고력 훈련까지 수행합니다.
            </p>
            <div className="pt-4 space-y-4">
              <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary/20 transition-colors">
                <div className="bg-white p-2.5 rounded-lg shadow-sm text-primary font-bold">01</div>
                <div>
                  <h3 className="font-bold text-slate-800">학교별 맞춤 분석 시스템</h3>
                  <p className="text-sm text-slate-500 mt-1">방대한 기출 데이터 기반 출제 포인트 선별</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary/20 transition-colors">
                <div className="bg-white p-2.5 rounded-lg shadow-sm text-primary font-bold">02</div>
                <div>
                  <h3 className="font-bold text-slate-800">통합 최적화 커리큘럼</h3>
                  <p className="text-sm text-slate-500 mt-1">내신과 수능의 교차점을 분석하여 효율 극대화</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block bg-secondary/30 aspect-square rounded-[3rem] rotate-3 relative shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-primary/20 scale-[5] font-black opacity-10 uppercase select-none">VISION</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="h-full snap-start flex flex-col items-center justify-center px-4 bg-slate-50/50">
        <div className="max-w-5xl w-full text-center space-y-12">
          <div className="space-y-4">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">Management System</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">당신의 성적을 <span className="text-primary font-black">디자인</span>합니다</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              단순한 인터넷 강의가 아닙니다. 학생 한 명 한 명을 밀착 마크하는<br />
              비전138만의 하이엔드 관리 솔루션을 경험하세요.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: '학습 플랜 설계', desc: '주간 맞춤형 스케줄' },
              { title: '과제 1:1 피드백', desc: '당일 해결 원칙' },
              { title: '출결 시간 관리', desc: '빈틈없는 학습 감시' },
              { title: '리포트 제공', desc: '데이터 기반 성적 분석' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2.5rem] soft-shadow border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold mx-auto mb-6 text-xl">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xl font-bold text-slate-800 pt-8 animate-pulse">
            관리가 없다면 결과도 없습니다.
          </p>
        </div>
      </section>

      {/* Section 3 & Final Outro */}
      <section className="h-full snap-start flex flex-col items-center justify-center text-center px-4 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px]"></div>

        <div className="max-w-4xl w-full relative z-10 space-y-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-primary-foreground text-sm font-bold tracking-widest uppercase">Start Now</span>
          <h2 className="text-5xl md:text-8xl font-black tracking-tight leading-none">
            결국 승자는<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-300">비전138</span>입니다.
          </h2>
          <p className="text-xl md:text-2xl font-light text-slate-400">
            시간 낭비 없는 효율성, 압도적인 관리력, 독보적인 콘텐츠.<br />
            이제 당신의 <span className="text-white font-black">합격</span>을 시작하십시오.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-white text-xl px-12 py-8 rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 font-bold">
              <Link href="/signup">무료 상담 신청하기</Link>
            </Button>
            <Button size="lg" variant="ghost" asChild className="text-white hover:bg-white/10 text-xl px-12 py-8 rounded-2xl font-bold border-white/20 border">
              <Link href="/lectures">강의실 구경하기</Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-0 right-0 text-slate-500 text-sm font-medium">
          © 2026 VISION 138 ACADEMY. PRESERVE THE FUTURE.
        </div>
      </section>

      {/* 내부 Footer (Snap End 처리를 통해 스크롤 시 자연스럽게 연결) */}
      <footer className="snap-end h-[20vh] flex flex-col items-center justify-center bg-slate-900 text-slate-400 text-center text-sm border-t border-slate-800">
        <p>© 2024 VISION 138 Academy. All rights reserved.</p>
        <p className="mt-2">대표자: 한기옥 | 대구 수성구 만촌동 1500. 힐스테이트 만촌역 301동 1806호</p>
      </footer>
    </div>
  );
}
