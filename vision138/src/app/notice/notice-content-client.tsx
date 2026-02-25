"use client";

import { useEffect, useRef } from "react";
import { getNoticeById } from "@/app/actions/notice";

export default function NoticeContentClient({ noticeId, content }: { noticeId: number, content: string }) {
    const hasViewed = useRef(false);

    useEffect(() => {
        // 아코디언이 열려서 이 컴포넌트가 마운트되면 조회수 증가 (한 번만)
        if (!hasViewed.current) {
            hasViewed.current = true;
            getNoticeById(noticeId).catch(console.error);
        }
    }, [noticeId]);

    return (
        <div
            className="quill-content" // Quill 기본 CSS 호환을 위한 클래스
            dangerouslySetInnerHTML={{ __html: content }}
        />
    );
}
