import { getNotices } from "@/app/actions/notice";
import { Badge } from "@/components/ui/badge";
import { format, differenceInDays } from "date-fns";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Pin } from "lucide-react";
import NoticeContentClient from "./notice-content-client";

export const dynamic = "force-dynamic";

export default async function PublicNoticePage() {
    const notices = await getNotices();
    // 공지사항과 일반 게시물을 분리 (원한다면 분리해서 렌더링 가능, 일단은 전체 리스트에 뱃지만 다르게 처리하는 클래식한 방식 사용)

    return (
        <div className="min-h-screen bg-white pt-32 md:pt-36 pb-20 w-full overflow-x-hidden">
            <div className="container mx-auto px-4 max-w-4xl space-y-10">

                {/* 헤더 타이틀 */}
                <div className="text-center space-y-3 mb-10 md:mb-14">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">공지사항</h1>
                    <p className="text-slate-500 text-sm font-medium">비전138 원격학원의 주요 소식을 전해드립니다.</p>
                </div>

                {/* 클래식 게시판 영역 */}
                <div className="border-t-2 border-slate-900">

                    {/* 테이블 헤더 */}
                    <div className="hidden md:flex items-center py-4 border-b border-slate-200 bg-slate-50/50 text-sm font-bold text-slate-600">
                        <div className="w-16 text-center shrink-0">번호</div>
                        <div className="flex-1 px-4 text-left">제목</div>
                        <div className="w-28 text-center shrink-0">작성일</div>
                    </div>

                    {notices.length === 0 ? (
                        <div className="py-20 text-center text-slate-400">등록된 게시물이 없습니다.</div>
                    ) : (
                        <Accordion type="single" collapsible className="w-full">
                            {notices.map((notice: any, index: number) => {
                                const isNew = differenceInDays(new Date(), new Date(notice.createdAt)) <= 7;
                                const isPinned = notice.isPinned;

                                return (
                                    <AccordionItem key={notice.id} value={`item-${notice.id}`} className="border-b border-slate-100 last:border-b-0">

                                        {/* 리스트 아이템 (Trigger) */}
                                        <AccordionTrigger className={`hover:no-underline py-4 group transition-colors ${isPinned ? 'bg-indigo-50/30' : 'hover:bg-slate-50/30'} items-center`}>
                                            <div className="flex flex-col md:flex-row md:items-center flex-1 w-full gap-1.5 md:gap-0 text-left overflow-hidden">

                                                {/* 1. 데스크톱용 번호 / 아이콘 */}
                                                <div className="hidden md:block w-16 text-center shrink-0">
                                                    {isPinned ? (
                                                        <div className="flex justify-center">
                                                            <Pin className="w-4 h-4 text-indigo-500 fill-indigo-500/20 rotate-45" />
                                                        </div>
                                                    ) : (
                                                        <span className="text-slate-400 text-sm font-medium">{notices.length - index}</span>
                                                    )}
                                                </div>

                                                {/* 2. 제목 & (모바일용) 뱃지/작성일 */}
                                                <div className="flex-1 md:px-4 flex flex-col justify-center items-start gap-1 min-w-0 w-full overflow-hidden">
                                                    <div className="flex items-center gap-2 w-full min-w-0">
                                                        <span className={`font-bold transition-colors text-[15px] truncate flex-1 min-w-0 ${isPinned ? 'text-indigo-900 group-hover:text-primary' : 'text-slate-800 group-hover:text-primary'}`}>
                                                            {notice.title}
                                                        </span>
                                                        {/* 뱃지 및 아이콘 그룹 (너비 고정 및 정렬 유지용) */}
                                                        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                                                            {isPinned && (
                                                                <Pin className="md:hidden w-3.5 h-3.5 text-indigo-500 fill-indigo-500/10 rotate-45" />
                                                            )}
                                                            {isNew && (
                                                                <span className="inline-flex items-center justify-center bg-red-50 text-red-500 text-[10px] font-black px-1.5 py-0.5 rounded-sm">N</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {/* 모바일에서만 노출되는 작성일 */}
                                                    <span className="md:hidden text-[12px] text-slate-400 font-medium ml-0.5">
                                                        {format(new Date(notice.createdAt), "yyyy.MM.dd")}
                                                    </span>
                                                </div>

                                                {/* 3. 데스크톱용 작성일 */}
                                                <div className="hidden md:block w-28 text-center shrink-0 text-slate-400 text-sm font-medium">
                                                    {format(new Date(notice.createdAt), "yyyy.MM.dd")}
                                                </div>
                                            </div>
                                        </AccordionTrigger>

                                        {/* 본문 영역 (Content) */}
                                        <AccordionContent className="bg-slate-50/30">
                                            <div className="px-3 md:px-8 py-6 md:py-10 prose prose-slate max-w-none text-[14px] md:text-[15px] text-slate-700 leading-relaxed md:leading-loose border-t border-slate-100">
                                                <NoticeContentClient noticeId={notice.id} content={notice.content} />
                                            </div>
                                        </AccordionContent>

                                    </AccordionItem>
                                );
                            })}
                        </Accordion>
                    )}
                </div>

                {/* 하단 여백 및 페이징 영역(추후 도입을 대비한 공간) */}
                <div className="border-t border-slate-300 pt-8 mt-2" />
            </div>
        </div>
    );

}
