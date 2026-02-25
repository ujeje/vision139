"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 유튜브 URL에서 일반적인 메타데이터 추출 함수 (OEmbed API)
export async function fetchYoutubeMetadata(url: string) {
    try {
        // 1. oEmbed API를 통해 제목 및 썸네일 정보 가져오기
        const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
        const res = await fetch(oembedUrl);

        if (!res.ok) {
            throw new Error("유효하지 않은 유튜브 주소이거나 정보를 가져올 수 없습니다.");
        }

        const data = await res.json();
        return {
            title: data.title,
            thumbnailUrl: data.thumbnail_url,
        };
    } catch (error) {
        console.error("Error fetching YT metadata:", error);
        return null;
    }
}

export async function getLectures() {
    try {
        return await prisma.lecture.findMany({
            include: {
                teacher: true,
            },
            orderBy: { createdAt: "desc" },
        });
    } catch (error) {
        console.error("Error fetching lectures:", error);
        throw new Error("강의 목록을 불러오는 데 실패했습니다.");
    }
}

export async function createLecture(data: {
    teacherId: number;
    youtubeUrl: string;
    videoDuration: string;
}) {
    try {
        // URL 기반으로 유튜브에서 직접 메타데이터 가져오기
        const meta = await fetchYoutubeMetadata(data.youtubeUrl);
        if (!meta) {
            throw new Error("유튜브 동영상 정보를 불러오는데 실패했습니다.");
        }

        const lecture = await prisma.lecture.create({
            data: {
                teacherId: data.teacherId,
                youtubeUrl: data.youtubeUrl,
                videoDuration: data.videoDuration,
                title: meta.title,
                thumbnailUrl: meta.thumbnailUrl,
            },
        });

        revalidatePath("/admin/lectures");
        revalidatePath("/lectures");
        return { success: true };
    } catch (error) {
        console.error("Error creating lecture:", error);
        throw new Error("강의 등록에 실패했습니다.");
    }
}

export async function deleteLecture(id: number) {
    try {
        await prisma.lecture.delete({
            where: { id },
        });
        revalidatePath("/admin/lectures");
        revalidatePath("/lectures");
    } catch (error) {
        console.error(`Error deleting lecture ${id}:`, error);
        throw new Error("강의 삭제에 실패했습니다.");
    }
}

export async function updateLecture(
    id: number,
    data: {
        teacherId: number;
        youtubeUrl: string;
        videoDuration: string;
    }
) {
    try {
        const meta = await fetchYoutubeMetadata(data.youtubeUrl);
        if (!meta) {
            throw new Error("유튜브 동영상 정보를 불러오는데 실패했습니다.");
        }

        await prisma.lecture.update({
            where: { id },
            data: {
                teacherId: data.teacherId,
                youtubeUrl: data.youtubeUrl,
                videoDuration: data.videoDuration,
                title: meta.title,
                thumbnailUrl: meta.thumbnailUrl,
            },
        });

        revalidatePath("/admin/lectures");
        revalidatePath("/lectures");
        return { success: true };
    } catch (error) {
        console.error(`Error updating lecture ${id}:`, error);
        throw new Error("강의 연동 정보 수정에 실패했습니다.");
    }
}
