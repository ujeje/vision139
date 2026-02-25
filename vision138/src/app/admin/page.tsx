import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">대시보드</h1>
            </div>

            <p className="text-slate-500">
                비전138 원격학원 통합 관리자 시스템입니다. 좌측 메뉴를 통해 학원 콘텐츠를 관리하세요.
            </p>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="rounded-none border-slate-200 shadow-none">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-bold text-slate-500">
                            공지사항 관리
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black mb-6 text-slate-800">게시물 및 알림</div>
                        <Button asChild size="sm" variant="outline" className="border-slate-300 font-bold hover:bg-slate-50">
                            <Link href="/admin/notices">관리하러 가기</Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card className="rounded-none border-slate-200 shadow-none">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-bold text-slate-500">
                            선생님 라인업
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black mb-6 text-slate-800">강사진 프로필</div>
                        <Button asChild size="sm" variant="outline" className="border-slate-300 font-bold hover:bg-slate-50">
                            <Link href="/admin/teachers">관리하러 가기</Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card className="rounded-none border-slate-200 shadow-none">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-bold text-slate-500">
                            원격강의(영상) 연동
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black mb-6 text-slate-800">유튜브 VOD 관리</div>
                        <Button asChild size="sm" variant="outline" className="border-slate-300 font-bold hover:bg-slate-50">
                            <Link href="/admin/lectures">관리하러 가기</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
