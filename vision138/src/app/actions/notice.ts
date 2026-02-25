"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 모든 공지사항 가져오기 (고정글 상단, 최신순 정렬)
export async function getNotices() {
    try {
        const notices = await prisma.notice.findMany({
            orderBy: [
                { isPinned: "desc" },
                { createdAt: "desc" },
            ],
        });
        return notices;
    } catch (error) {
        console.error("Error fetching notices:", error);
        throw new Error("공지사항을 불러오는 데 실패했습니다.");
    }
}

// 특정 공지사항 가져오기 (수정용 등)
export async function getNotice(id: number) {
    try {
        const notice = await prisma.notice.findUnique({
            where: { id },
        });
        if (!notice) throw new Error("공지사항을 찾을 수 없습니다.");
        return notice;
    } catch (error) {
        console.error(`Error fetching notice ${id}:`, error);
        throw new Error("공지사항 조회 실패");
    }
}

// 특정 공지사항 가져오기 및 조회수 증가 (고객 조회용)
export async function getNoticeById(id: number) {
    try {
        const notice = await prisma.notice.update({
            where: { id },
            data: { viewCount: { increment: 1 } },
        });
        return notice;
    } catch (error) {
        console.error(`Error fetching notice ${id}:`, error);
        throw new Error("공지사항 조회 실패");
    }
}

// 공지사항 생성
export async function createNotice(data: { title: string; content: string; isPinned: boolean }) {
    try {
        await prisma.notice.create({
            data: {
                title: data.title,
                content: data.content,
                isPinned: data.isPinned,
            },
        });
        revalidatePath("/admin/notices");
        revalidatePath("/notice");
    } catch (error) {
        console.error("Error creating notice:", error);
        throw new Error("공지사항 등록 실패");
    }
}

// 공지사항 수정
export async function updateNotice(id: number, data: { title: string; content: string; isPinned: boolean }) {
    try {
        await prisma.notice.update({
            where: { id },
            data: {
                title: data.title,
                content: data.content,
                isPinned: data.isPinned,
            },
        });
        revalidatePath("/admin/notices");
        revalidatePath("/notice");
    } catch (error) {
        console.error(`Error updating notice ${id}:`, error);
        throw new Error("공지사항 수정 실패");
    }
}

// 공지사항 삭제
export async function deleteNotice(id: number) {
    try {
        await prisma.notice.delete({
            where: { id },
        });
        revalidatePath("/admin/notices");
        revalidatePath("/notice");
    } catch (error) {
        console.error(`Error deleting notice ${id}:`, error);
        throw new Error("공지사항 삭제 실패");
    }
}
