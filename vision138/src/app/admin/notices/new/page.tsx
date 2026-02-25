"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css"; // 에디터 테마 스타일
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { createNotice } from "@/app/actions/notice";

// Client-side 에디터를 위해 Next.js의 동적 임포트 사용 (SSR 방지)
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function NewNoticePage() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isPinned, setIsPinned] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) {
            alert("제목과 내용을 모두 입력해주세요.");
            return;
        }

        try {
            setIsSubmitting(true);
            await createNotice({ title, content, isPinned });
            alert("성공적으로 등록되었습니다.");
            router.push("/admin/notices");
        } catch (error) {
            alert("등록에 실패했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">새 공지사항 작성</h1>
                <p className="text-slate-500 mt-2">중요도와 에디터를 활용하여 공지를 등록하세요.</p>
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
                        {isSubmitting ? "등록 중..." : "목록에 등록하기"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
