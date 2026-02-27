"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="h-auto md:h-screen md:overflow-y-scroll md:snap-y md:snap-mandatory scroll-smooth">

      {/* Hero Section */}
      <section className="pt-32 pb-12 md:pb-0 md:min-h-0 md:h-screen md:snap-start flex flex-col items-center justify-center text-center px-4 pastel-gradient relative md:pt-20">
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-base font-bold mb-6 tracking-wide">Premium Academy</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tighter text-slate-900 leading-[1.1]">
            VISION <span className="text-primary">138</span>
          </h1>
          <p className="text-xl md:text-2xl font-bold mb-8 text-slate-800 max-w-2xl mx-auto leading-relaxed">
            비전138 원격학원은<br />
            <span className="text-slate-900 decoration-primary/30 decoration-4 md:decoration-8 underline-offset-4 underline">고등 내신과 수능을 동시에 잡는</span><br />
            프리미엄 입시 전문 원격 학원입니다.
          </p>
          <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-16 md:mb-20 font-medium">
            우리는 단순히 강의를 제공하지 않습니다.<br />
            학생 한 명 한 명의 성적 곡선을 설계하고,<br />
            목표 대학까지의 로드맵을 끝까지 관리합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white text-lg px-10 py-7 rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 font-bold">
              <Link href="/lectures">원격 강의 수강</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section 1 */}
      <section className="md:min-h-0 md:h-screen md:snap-start flex flex-col items-center justify-center px-4 py-8 md:py-0 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48 hidden md:block"></div>
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 md:gap-16 items-center relative z-10 bg-white p-8 md:p-0 rounded-[2.5rem] md:rounded-none shadow-xl shadow-slate-200/50 md:shadow-none border border-slate-100 md:border-none md:bg-transparent">
          <div className="text-left flex flex-col justify-center">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 md:mb-4">01. System</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
              고등 내신·수능<br /><span className="text-primary">전문 시스템</span>
            </h2>
            <p className="text-xl text-slate-500 leading-relaxed font-medium mb-6 md:mb-8">
              고1부터 고3까지,<br />
              학교별 내신 전략과 수능 실전 대비를<br className="hidden md:block" />동시에 운영합니다.
            </p>
            <div className="pt-0 flex flex-col gap-0.5 text-left">
              {[
                "학교별 시험 분석",
                "출제 경향 기반 문제 구성",
                "수능 연계·비연계 커리큘럼",
                "등급 상승 최적화 단계별 설계"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 py-1 px-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                  <span className="text-base md:text-[17px] font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-10 md:pt-14">
              <p className="text-xl md:text-2xl font-bold text-slate-800 inline-block break-keep leading-tight">
                “공부를 한다”가 아니라<br />
                <span className="text-primary">“점수를 만든다”</span>에 집중합니다.
              </p>
            </div>
          </div>
          <div className="hidden md:flex bg-secondary/30 aspect-square rounded-[3rem] rotate-3 relative shadow-2xl overflow-hidden items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
            <div className="text-secondary-foreground flex flex-col items-center justify-center relative z-10">
              <span className="text-9xl font-black">1</span>
              <span className="text-2xl font-bold tracking-widest mt-2 uppercase text-white drop-shadow-md">System</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="md:min-h-0 md:h-screen md:snap-start flex flex-col items-center justify-center px-4 py-8 md:py-0 bg-slate-50/50 md:bg-transparent">
        <div className="max-w-5xl w-full text-center flex flex-col items-center justify-center bg-primary/5 md:bg-transparent p-8 md:p-0 rounded-[2.5rem] md:rounded-none shadow-xl shadow-slate-200/50 md:shadow-none border border-primary/10 md:border-none">
          <div className="flex flex-col items-center mb-8 md:mb-12">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 md:mb-4">02. Management</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">철저한 <span className="text-primary font-black">관리 시스템</span></h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
              원격이지만, 방치하지 않습니다.<br />
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {[
              { title: '주간 학습 플랜 설계' },
              { title: '일일 과제 점검 및 피드백' },
              { title: '출결·학습 시간 관리' },
              { title: '성취도 리포트 제공' },
              { title: '학부모 상담 시스템 운영' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 md:p-8 rounded-2xl md:rounded-[2rem] soft-shadow border border-slate-100 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 md:w-14 md:h-14 bg-primary/5 md:bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold mb-3 md:mb-4 text-lg md:text-2xl shrink-0 shadow-sm md:shadow-none">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-slate-800 leading-snug text-base md:text-[17px] break-keep">{item.title}</h3>
              </div>
            ))}
          </div>

          <p className="text-lg md:text-xl font-bold text-slate-800 pt-10 md:pt-14 relative z-10 break-keep">
            관리 없는 강의는 의미 없습니다.<br className="md:hidden" /> <span className="text-primary">비전138은 관리까지 완성된 학원</span>입니다.
          </p>
        </div>
      </section>

      {/* Section 3 */}
      <section className="md:min-h-0 md:h-screen md:snap-start flex flex-col items-center justify-center px-4 py-8 md:py-0 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -ml-48 -mb-48 hidden md:block"></div>
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 md:gap-16 items-center relative z-10 md:rtl bg-primary/10 md:bg-transparent p-8 md:p-0 rounded-[2.5rem] md:rounded-none shadow-xl shadow-slate-200/50 md:shadow-none border border-primary/10 md:border-none">
          <div className="text-left md:ltr flex flex-col justify-center">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 md:mb-4">03. Contents</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
              고퀄리티 <span className="text-primary">콘텐츠</span>
            </h2>
            <p className="text-xl text-slate-500 leading-relaxed font-medium mb-6 md:mb-8">
              콘텐츠의 수준이 결과를 결정합니다.
            </p>
            <div className="pt-2 grid grid-cols-1 gap-3">
              {[
                "자체 제작 프리미엄 교재",
                "내신·수능 기출 심층 분석",
                "학교별 맞춤형 변형 문제",
                "실전형 모의고사 시스템",
                "누적 데이터 기반 문항 설계"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white md:bg-transparent p-2.5 md:p-0 rounded-lg md:rounded-none shadow-sm md:shadow-none border border-slate-50 md:border-none">
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-400 text-xs md:text-sm font-bold">✓</div>
                  <span className="text-base md:text-[17px] font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <div className="pt-10 md:pt-14">
              <p className="text-xl md:text-2xl font-bold text-slate-800 pt-2 inline-block">
                우리는 문제를 모으지 않습니다.<br /><span className="text-primary">출제 의도를 해부</span>합니다.
              </p>
            </div>
          </div>
          <div className="hidden md:flex bg-primary/5 aspect-square rounded-[3rem] -rotate-3 relative shadow-2xl overflow-hidden items-center justify-center border border-primary/10">
            <div className="text-primary flex flex-col items-center justify-center">
              <span className="text-9xl font-black opacity-30">3</span>
              <span className="text-2xl font-bold tracking-widest mt-2 uppercase text-primary/80 drop-shadow-md">Contents</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 & 5 Combined */}
      <section className="md:min-h-0 md:h-screen md:snap-start flex flex-col items-center justify-center px-4 py-8 md:py-0 md:bg-slate-50/50">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Section 4 */}
          <div className="bg-slate-50 p-8 md:p-14 rounded-[2.5rem] md:rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-center">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 md:mb-4">04. Lecture</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              압도적 <span className="text-primary font-black">강의력</span>
            </h2>
            <p className="text-base md:text-lg text-slate-500 mb-6 md:mb-8 leading-relaxed font-medium">
              강의는 단순 전달이 아닙니다.<br />이해 → 적용 → 체화까지 이끌어야 합니다.
            </p>
            <ul className="space-y-3.5 mb-8">
              {['개념을 구조화하는 설명력', '문제를 꿰뚫는 사고 훈련', '시험장에서 바로 써먹는 전략', '학생을 몰입시키는 강의 집중도'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-bold text-base md:text-[17px]">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6 border-t border-slate-200">
              <p className="text-lg md:text-xl font-bold text-slate-800">
                한 번 듣고 끝나는 강의가 아니라<br />
                <span className="text-primary">성적이 변하는 강의</span>를 합니다.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 md:p-14 rounded-[2.5rem] md:rounded-[3rem] shadow-xl shadow-slate-200/50 border border-primary/20 md:border-slate-100 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 md:mb-4 relative z-10">05. Teachers</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 relative z-10">
              과목별 <span className="text-primary font-black">대표 강사진</span>
            </h2>
            <p className="text-base md:text-lg text-slate-500 mb-6 md:mb-8 leading-relaxed font-medium relative z-10">
              각 과목은 해당 분야의 전문 강사가<br />직접 책임집니다.
            </p>
            <ul className="space-y-3.5 mb-8 relative z-10">
              {['수능 실전 경험 기반 강의', '내신·수능 통합 전략 수립', '과목별 최고 수준 콘텐츠 제작'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-bold text-base md:text-[17px]">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6 border-t border-primary/20 relative z-10">
              <p className="text-lg md:text-xl font-bold text-slate-800">
                과목마다 “잘하는 강사”가 아니라<br />
                <span className="text-primary">대표 강사 체제</span>로 운영합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Outro */}
      <section className="min-h-screen md:min-h-0 md:h-screen md:snap-start flex flex-col items-center justify-center text-center px-4 py-24 md:py-0 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-primary/20 rounded-full blur-[100px] md:blur-[120px]"></div>

        <div className="max-w-5xl w-full relative z-10 space-y-12 md:space-y-16">

          <div className="grid md:grid-cols-2 gap-10 md:gap-12 text-left bg-white/5 p-8 md:p-14 rounded-[2.5rem] md:rounded-[3rem] border border-white/10 backdrop-blur-md">
            <div>
              <h3 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 text-primary">비전138이 다른 이유</h3>
              <ul className="space-y-4 md:space-y-5">
                {[
                  "온라인이지만 오프라인보다 철저한 관리",
                  "강의가 아니라 시스템",
                  "콘텐츠가 아니라 전략",
                  "공부가 아니라 결과"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 md:gap-4 text-base md:text-lg font-bold text-slate-200">
                    <span className="text-primary text-xl">✔</span> <span className="break-keep">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
              <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-slate-400">목표는 단 하나</h3>
              <div className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 md:mb-8">합격.</div>
              <p className="text-slate-300 leading-relaxed font-medium text-base md:text-lg break-keep">
                비전138 원격학원은<br />
                학생의 시간을 낭비하지 않습니다.<br />
                우리는 결과로 말합니다.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
            <Button size="lg" asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white text-lg md:text-xl px-10 md:px-12 py-7 md:py-8 rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 font-bold">
              <Link href="/signup">회원가입</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 내부 Footer (Snap End 처리를 통해 스크롤 시 자연스럽게 연결) */}
      <footer className="md:snap-end flex flex-col items-center justify-center bg-slate-950 px-6 py-12 md:py-16 border-t border-slate-900 relative overflow-hidden">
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
    </div>
  );
}
