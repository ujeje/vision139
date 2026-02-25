"use client";

import { useEffect, useState, useMemo } from "react";
import { getLectures, createLecture, updateLecture, deleteLecture, fetchYoutubeMetadata } from "@/app/actions/lecture";
import { getTeachers } from "@/app/actions/teacher";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminLecturesPage() {
    const [lectures, setLectures] = useState<any[]>([]);
    const [teachers, setTeachers] = useState<any[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isValidating, setIsValidating] = useState(false);

    // 폼 상태 및 수정 모드
    const [editingId, setEditingId] = useState<number | null>(null);
    const [teacherId, setTeacherId] = useState<string>("");
    const [url, setUrl] = useState("");
    const [videoDuration, setVideoDuration] = useState("");
    const [preview, setPreview] = useState<{ title: string; thumbnailUrl: string } | null>(null);

    async function loadData() {
        setLectures(await getLectures());
        setTeachers(await getTeachers());
    }

    useEffect(() => {
        loadData();
    }, []);

    // 선생님별 강의 그룹핑 로직
    const groupedLectures = useMemo(() => {
        const groups: Record<number, { teacher: any; items: any[] }> = {};

        teachers.forEach(t => {
            groups[t.id] = { teacher: t, items: [] };
        });

        lectures.forEach(l => {
            if (groups[l.teacherId]) {
                groups[l.teacherId].items.push(l);
            }
        });

        return Object.values(groups).filter(g => g.items.length > 0);
    }, [lectures, teachers]);

    // 유튜브 URL 블러 아웃 시 메타데이터 추출
    const handleUrlBlur = async () => {
        if (!url) return;
        try {
            setIsValidating(true);
            const meta = await fetchYoutubeMetadata(url);
            setPreview(meta || null);
        } finally {
            setIsValidating(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!teacherId || !url || !videoDuration) {
            alert("선생님, 유튜브 URL, 수동 입력 영상 길이를 모두 입력하세요.");
            return;
        }

        try {
            setIsSubmitting(true);
            const payload = {
                teacherId: parseInt(teacherId, 10),
                youtubeUrl: url,
                videoDuration,
            };

            if (editingId) {
                await updateLecture(editingId, payload);
                alert("연동된 강의 정보가 수정되었습니다.");
            } else {
                await createLecture(payload);
                alert("강의가 성공적으로 연동 등록되었습니다.");
            }

            handleCancelEdit();
            await loadData();
        } catch (error) {
            console.error(error);
            alert("처리 중 에러가 발생했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEditClick = (lecture: any) => {
        setEditingId(lecture.id);
        setTeacherId(lecture.teacherId.toString());
        setUrl(lecture.youtubeUrl);
        setVideoDuration(lecture.videoDuration);
        setPreview({
            title: lecture.title,
            thumbnailUrl: lecture.thumbnailUrl,
        });

        // 스크롤 상단 폼으로 이동
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setTeacherId("");
        setUrl("");
        setVideoDuration("");
        setPreview(null);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("연동된 유튜브 강의를 목록에서 삭제할까요?")) return;
        try {
            await deleteLecture(id);
            if (editingId === id) handleCancelEdit();
            await loadData();
        } catch {
            alert("강의 삭제 실패");
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">원본 강의 관리</h1>
                <p className="text-slate-500 mt-2">유튜브 영상을 선생님에 매핑(연동)하여 관리하며, 선생님별 등록 현황을 그룹화하여 파악합니다.</p>
            </div>

            <div className="grid lg:grid-cols-[380px_1fr] gap-8">
                {/* 1. 강의 등록 연동 폼 (Fixed on Large Screens) */}
                <div className="h-fit lg:sticky lg:top-8 bg-white p-6 border-t-2 border-b border-slate-900 transition-all z-10">
                    <h2 className={`text-xl font-bold mb-6 ${editingId ? "text-slate-800" : ""}`}>
                        {editingId ? "연동 관리 수정" : "새 강의 영상 연동"}
                    </h2>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <Label>담당 선생님 매핑</Label>
                            <Select value={teacherId} onValueChange={setTeacherId}>
                                <SelectTrigger>
                                    <SelectValue placeholder="선생님을 선택하세요" />
                                </SelectTrigger>
                                <SelectContent>
                                    {teachers.map(t => (
                                        <SelectItem key={t.id} value={t.id.toString()}>{t.subject} - {t.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>YouTube 원본 동영상 링크</Label>
                            <Input
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                onBlur={handleUrlBlur}
                                placeholder="https://youtu.be/..."
                            />
                            {isValidating && <p className="text-xs text-blue-500 mt-1">유튜브 메타데이터 스캐닝 중...</p>}
                        </div>

                        {/* 메타데이터 프리뷰 박스 */}
                        {preview && (
                            <div className="p-3 bg-slate-50 border border-slate-200 space-y-2">
                                <Label className="text-[11px] font-bold text-slate-800 tracking-tight">OEmbed TITLE PREVIEW</Label>
                                <p className="text-sm font-semibold leading-snug line-clamp-1 text-slate-900">{preview.title}</p>
                                <div className="rounded-sm overflow-hidden border border-slate-200">
                                    <img src={preview.thumbnailUrl} alt="Thumbnail preview" className="w-full aspect-video object-cover hover:scale-105 transition-transform" />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label>영상 길이(런타임) 수동입력</Label>
                            <Input value={videoDuration} onChange={e => setVideoDuration(e.target.value)} placeholder="예: 45분 / 01:23:45" />
                        </div>

                        <div className="pt-2 flex flex-col gap-2">
                            <Button type="submit" disabled={isSubmitting} className={`w-full rounded-none font-bold ${editingId ? "bg-slate-700 hover:bg-slate-600" : "bg-slate-900 hover:bg-slate-800"}`}>
                                {isSubmitting ? "처리 중..." : (editingId ? "수정 정보 저장" : "새 강의 매핑하기")}
                            </Button>
                            {editingId && (
                                <Button type="button" variant="outline" onClick={handleCancelEdit} disabled={isSubmitting} className="rounded-none font-bold border-slate-300">
                                    작업 취소 (신규 등록으로 돌아가기)
                                </Button>
                            )}
                        </div>
                    </form>
                </div>

                {/* 2. 선생님별 연동 강의 목록 뷰어 */}
                <div className="space-y-8 lg:overflow-visible">
                    {groupedLectures.length === 0 ? (
                        <div className="p-16 text-center text-slate-500 bg-white border-t-2 border-b border-slate-900">
                            등록된 수업 영상이 아직 없습니다.
                        </div>
                    ) : (
                        groupedLectures.map((group) => (
                            <div key={group.teacher.id} className="bg-white border-t-2 border-b border-slate-900 overflow-hidden mb-8">
                                <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-slate-200 text-slate-700 font-bold flex items-center justify-center shrink-0">
                                            {group.teacher.subject}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">{group.teacher.name} 선생님</h3>
                                            <p className="text-xs text-slate-500 font-medium">{group.teacher.courseName}</p>
                                        </div>
                                    </div>
                                    <div className="text-sm font-semibold text-slate-800 bg-white px-3 py-1 border border-slate-200">
                                        연동 <span className="text-slate-900 bg-slate-100 px-1.5 py-0.5 ml-1">{group.items.length}</span>
                                    </div>
                                </div>
                                <div className="p-4 grid sm:grid-cols-2 gap-4">
                                    {group.items.map(lecture => (
                                        <div key={lecture.id} className={`group bg-white border flex flex-col overflow-hidden transition-all hover:border-slate-400 ${editingId === lecture.id ? "ring-2 ring-slate-800 border-none" : "border-slate-200"}`}>
                                            <div className="relative aspect-video w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                                                <img src={lecture.thumbnailUrl} alt={lecture.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 font-mono font-medium backdrop-blur-sm">
                                                    {lecture.videoDuration}
                                                </span>
                                            </div>
                                            <div className="p-3 flex flex-col flex-1">
                                                <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-3">
                                                    {lecture.title}
                                                </h4>
                                                <div className="mt-auto flex justify-between items-center pt-2 border-t border-slate-100">
                                                    <Button variant="ghost" size="sm" asChild className="h-7 text-xs text-slate-500 hover:text-slate-900 hover:bg-slate-100 px-2 rounded-sm">
                                                        <a href={lecture.youtubeUrl} target="_blank" rel="noreferrer">원본 영상</a>
                                                    </Button>
                                                    <div className="flex gap-1">
                                                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(lecture)} className="h-7 w-7 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-sm">
                                                            ✏️
                                                        </Button>
                                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(lecture.id)} className="h-7 w-7 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-sm">
                                                            ❌
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
