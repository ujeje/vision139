"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { getNotice, updateNotice } from "@/app/actions/notice";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function EditNoticePage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const router = useRouter();
    const noticeId = parseInt(resolvedParams.id, 10);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isPinned, setIsPinned] = useState(false);

    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        async function loadNotice() {
            try {
                const notice = await getNotice(noticeId);
                setTitle(notice.title);
                setContent(notice.content);
                setIsPinned(notice.isPinned);
            } catch (error) {
                alert("공지사항 정보를 불러오지 못했습니다.");
                router.push("/admin/notices");
            } finally {
                setIsLoading(false);
            }
        }
        loadNotice();
    }, [noticeId, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) {
            alert("제목과 내용을 모두 입력해주세요.");
            return;
        }

        try {
            setIsSubmitting(true);
            await updateNotice(noticeId, { title, content, isPinned });
            alert("공지사항이 성공적으로 수정되었습니다.");
            router.push("/admin/notices");
        } catch (error) {
            alert("수정에 실패했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return <div className="p-8 text-center text-slate-500 font-bold">공지사항 정보를 불러오는 중입니다...</div>;
    }

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">공지사항 수정</h1>
                <p className="text-slate-500 mt-2">기존에 작성된 공지사항의 내용을 수정합니다.</p>
            </div>

            <form onSubmit={handleSubmit} className="border-t-2 border-b border-slate-900 py-6 space-y-6">
                <div className="space-y-3">
                    <Label htmlFor="title" className="text-base font-semibold">제목</Label>
                    <Input
                        id="title"
                        placeholder="공지사항 제목을 입력하세요"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-lg py-6"
                    />
                </div>

                <div className="flex items-center space-x-2 bg-slate-50 p-4 border rounded-lg">
                    <Checkbox
                        id="isPinned"
                        checked={isPinned}
                        onCheckedChange={(checked) => setIsPinned(checked as boolean)}
                    />
                    <Label htmlFor="isPinned" className="font-semibold text-slate-700 cursor-pointer">
                        상단 고정 (필독 공지)
                    </Label>
                    <span className="text-sm text-slate-500 ml-2">활성화 시 목록 최상단에 고정 노출됩니다.</span>
                </div>

                <div className="space-y-3">
                    <Label className="text-base font-semibold">내용</Label>
                    <div className="bg-white">
                        {/* @ts-ignore */}
                        <ReactQuill
                            theme="snow"
                            value={content}
                            onChange={setContent}
                            className="h-80 mb-12"
                            placeholder="상세 내용을 작성해주세요..."
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-200 mt-12">
                    <Button type="button" variant="outline" onClick={() => router.back()} disabled={isSubmitting} className="rounded-none font-bold border-slate-300">
                        취소
                    </Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 rounded-none font-bold" disabled={isSubmitting}>
                        {isSubmitting ? "저장 중..." : "수정 내용 저장하기"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
