import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getNotices, deleteNotice } from "@/app/actions/notice";
import { format } from "date-fns";

export default async function AdminNoticesPage() {
    const notices = await getNotices();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">공지사항 관리</h1>
                    <p className="text-slate-500 mt-2">학원 주요 소식 및 안내사항을 등록하고 관리합니다.</p>
                </div>
                <Button asChild className="bg-slate-900 hover:bg-slate-800 rounded-none font-bold">
                    <Link href="/admin/notices/new">새 공지 작성</Link>
                </Button>
            </div>

            <div className="border-t-2 border-b border-slate-900 overflow-hidden bg-white">
                <Table>
                    <TableHeader className="bg-slate-50 border-b border-slate-200">
                        <TableRow>
                            <TableHead className="w-[100px] text-center hidden md:table-cell">번호</TableHead>
                            <TableHead>제목</TableHead>
                            <TableHead className="w-[150px] text-center hidden md:table-cell">작성일</TableHead>
                            <TableHead className="w-[100px] text-center hidden md:table-cell">조회수</TableHead>
                            <TableHead className="w-[100px] text-center">관리</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {notices.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-32 text-slate-500">
                                    등록된 공지사항이 없습니다.
                                </TableCell>
                            </TableRow>
                        ) : (
                            notices.map((notice: any, index: number) => (
                                <TableRow key={notice.id}>
                                    <TableCell className="text-center font-medium hidden md:table-cell">
                                        {notice.isPinned ? (
                                            <Badge variant="secondary" className="bg-slate-800 text-white hover:bg-slate-800 rounded-sm px-2 text-[11px]">공지</Badge>
                                        ) : (
                                            <span className="text-slate-500">{notices.length - index}</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="font-bold text-slate-800">
                                        <div className="flex flex-col gap-1 min-w-0">
                                            <div className="flex items-center gap-2 min-w-0">
                                                {/* 모바일 뱃지 */}
                                                {notice.isPinned && (
                                                    <Badge variant="secondary" className="md:hidden bg-slate-800 text-white hover:bg-slate-800 rounded-sm px-1.5 py-0 text-[10px] shrink-0">공지</Badge>
                                                )}
                                                <span className="truncate">{notice.title}</span>
                                            </div>
                                            {/* 모바일 전용 보조 정보 (날짜, 조회수) */}
                                            <div className="flex md:hidden items-center gap-3 text-[12px] text-slate-500 font-normal mt-1">
                                                <span>{format(new Date(notice.createdAt), "yyyy.MM.dd")}</span>
                                                <span>조회 {notice.viewCount}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center text-slate-500 text-sm hidden md:table-cell">
                                        {format(new Date(notice.createdAt), "yyyy.MM.dd")}
                                    </TableCell>
                                    <TableCell className="text-center text-slate-500 hidden md:table-cell">{notice.viewCount}</TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex md:flex-col justify-center gap-1">
                                            <Button variant="ghost" size="sm" asChild className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-sm h-8 px-2">
                                                <Link href={`/admin/notices/${notice.id}`}>수정</Link>
                                            </Button>
                                            <form action={async () => {
                                                "use server";
                                                await deleteNotice(notice.id);
                                            }}>
                                                <Button variant="ghost" size="sm" className="text-red-500 w-full hover:text-red-700 hover:bg-red-50 rounded-sm h-8 px-2" type="submit">
                                                    삭제
                                                </Button>
                                            </form>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
