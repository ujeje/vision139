import { getTeachers } from "@/app/actions/teacher";
import { getLectures } from "@/app/actions/lecture";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlayCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function PublicLecturesPage() {
    const teachers = await getTeachers();
    const lectures = await getLectures();

    return (
        <div className="min-h-screen bg-white pt-32 md:pt-36 pb-20">
            <div className="container mx-auto px-4 max-w-5xl space-y-10">

                {/* 헤더 타이틀 */}
                <div className="text-center space-y-3 mb-10 md:mb-14">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">원격 강의</h1>
                    <p className="text-slate-500 text-sm font-medium">비전138 원격학원 전문 강사진의 밀도 높은 VOD 수업입니다.</p>
                </div>

                {teachers.length === 0 ? (
                    <div className="border-t-2 border-slate-900 py-20 text-center text-slate-400 font-medium text-sm">
                        등록된 선생님 및 강의가 없습니다.
                    </div>
                ) : (
                    <div className="space-y-16">
                        {teachers.map((teacher: any) => {
                            const courseLectures = lectures.filter((l: any) => l.teacherId === teacher.id);

                            return (
                                <section key={teacher.id} className="space-y-6">

                                    {/* 강사 헤더 (별도로 분리된 단일 라인 + 정보 영역 Glassmorphism) */}
                                    <div className="border-b-2 border-slate-900">
                                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-slate-200/40 backdrop-blur-md px-4 py-5 md:px-6 md:py-6 rounded-t-2xl border-x border-t border-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] relative overflow-hidden">
                                            <div className="relative z-10">
                                                <span className="text-sm font-bold text-slate-700 mr-3 bg-white px-2.5 py-1 rounded-full shadow-sm">
                                                    {teacher.subject}
                                                </span>
                                                <h2 className="text-2xl font-black text-slate-900 inline-block tracking-tight mt-3 mb-1 md:my-0 md:inline-block">
                                                    {teacher.name} <span className="text-lg font-bold text-slate-400 ml-1">선생님</span>
                                                </h2>
                                                <span className="block mt-2 text-[14px] font-bold text-slate-600">
                                                    커리큘럼: {teacher.courseName}
                                                </span>
                                            </div>
                                            <div className="relative z-10 text-[13px] font-medium text-slate-600 flex items-center gap-3 bg-white/60 px-4 py-2 rounded-xl backdrop-blur-sm shadow-sm md:shadow-none md:bg-transparent md:px-0 md:py-0">
                                                <span>수강기간: {teacher.duration}</span>
                                                <span className="w-px h-3 bg-slate-300"></span>
                                                <span className="text-slate-800 font-bold">총 {courseLectures.length}강</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 강의 목록 Grid */}
                                    <div>
                                        {courseLectures.length === 0 ? (
                                            <div className="py-10 text-center text-slate-400 text-sm bg-slate-50/50 border border-slate-200">
                                                등록된 영상 강의가 아직 없습니다.
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                                {courseLectures.map((lecture: any) => (
                                                    <a
                                                        key={lecture.id}
                                                        href={lecture.youtubeUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="group flex flex-col border border-slate-200 bg-slate-100/20 hover:border-primary/30 hover:shadow-md transition-all duration-300 relative"
                                                    >
                                                        {/* 썸네일 영역 */}
                                                        <div className="relative aspect-video bg-slate-100 overflow-hidden border-b border-slate-200">
                                                            <img
                                                                src={lecture.thumbnailUrl}
                                                                alt={lecture.title}
                                                                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                                            />
                                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                                                                <PlayCircle className="w-10 h-10 text-white" />
                                                            </div>
                                                            <span className="absolute bottom-2 right-2 bg-black/90 text-white text-[10px] px-1.5 py-0.5 font-bold tracking-tighter">
                                                                {lecture.videoDuration}
                                                            </span>
                                                        </div>

                                                        {/* 텍스트 영역 - 유리막(Glassmorphism) 효과 적용 */}
                                                        <div className="p-4 flex-1 bg-slate-50/60 backdrop-blur-md shadow-[inset_0_1px_5px_rgba(255,255,255,0.6)] group-hover:bg-primary/5 transition-colors">
                                                            <h3 className="text-[14px] font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                                                                {lecture.title}
                                                            </h3>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                </section>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
