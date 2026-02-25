import { getNotices } from "@/app/actions/notice";
import { Badge } from "@/components/ui/badge";
import { format, differenceInDays } from "date-fns";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import NoticeContentClient from "./notice-content-client";

export const dynamic = "force-dynamic";

export default async function PublicNoticePage() {
    const notices = await getNotices();
    // 공지사항과 일반 게시물을 분리 (원한다면 분리해서 렌더링 가능, 일단은 전체 리스트에 뱃지만 다르게 처리하는 클래식한 방식 사용)

    return (
        <div className="min-h-screen bg-white pt-36 pb-20">
            <div className="container mx-auto px-4 max-w-4xl space-y-10">

                {/* 헤더 타이틀 */}
                <div className="text-center space-y-3 mb-8">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">공지사항</h1>
                    <p className="text-slate-500 text-sm font-medium">비전138 원격학원의 주요 소식을 전해드립니다.</p>
                </div>

                {/* 클래식 게시판 영역 */}
                <div className="border-t-2 border-slate-900">

                    {/* 테이블 헤더 */}
                    <div className="flex items-center py-4 border-b border-slate-200 bg-slate-50/50 text-sm font-bold text-slate-600">
                        <div className="w-16 text-center">번호</div>
                        <div className="flex-1 px-4 text-center">제목</div>
                        <div className="hidden md:block w-28 text-center">작성일</div>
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
                                        <AccordionTrigger className={`hover:no-underline py-4 group transition-colors ${isPinned ? 'bg-slate-50/50' : 'hover:bg-slate-50/30'}`}>
                                            <div className="flex items-center w-full">

                                                {/* 1. 번호 / 뱃지 */}
                                                <div className="w-16 text-center shrink-0">
                                                    {isPinned ? (
                                                        <Badge variant="secondary" className="bg-slate-800 text-white hover:bg-slate-800 font-bold px-2 py-0.5 border-none rounded-sm text-[11px] tracking-wide">공지</Badge>
                                                    ) : (
                                                        <span className="text-slate-400 text-sm font-medium">{notices.length - index}</span>
                                                    )}
                                                </div>

                                                {/* 2. 제목 */}
                                                <div className="flex-1 px-4 font-bold text-slate-800 flex items-center gap-2 group-hover:text-primary transition-colors text-left text-[15px]">
                                                    <span className="truncate leading-relaxed">{notice.title}</span>
                                                    {isNew && (
                                                        <span className="inline-flex items-center justify-center bg-red-50 text-red-500 text-[10px] font-black px-1.5 py-0.5 rounded-sm shrink-0">N</span>
                                                    )}
                                                </div>

                                                {/* 3. 작성일 */}
                                                <div className="hidden md:block w-28 text-center shrink-0 text-slate-400 text-sm font-medium">
                                                    {format(new Date(notice.createdAt), "yyyy.MM.dd")}
                                                </div>
                                            </div>
                                        </AccordionTrigger>

                                        {/* 본문 영역 (Content) */}
                                        <AccordionContent className="bg-slate-50/30">
                                            <div className="px-8 py-10 prose prose-slate max-w-none text-[15px] text-slate-700 leading-loose border-t border-slate-100">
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
