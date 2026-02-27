"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getTeachers() {
    try {
        return await prisma.teacher.findMany({
            orderBy: [
                { displayOrder: "asc" },
                { createdAt: "desc" }
            ],
        });
    } catch (error) {
        console.error("Error fetching teachers:", error);
        throw new Error("선생님 목록을 불러오는 데 실패했습니다.");
    }
}

export async function createTeacher(data: { subject: string; name: string; courseName: string; duration: string; displayOrder?: number }) {
    try {
        const teacher = await prisma.teacher.create({
            data: {
                ...data,
                displayOrder: data.displayOrder || 0
            },
        });
        revalidatePath("/admin/teachers");
        revalidatePath("/lectures");
        return { success: true };
    } catch (error) {
        console.error("Error creating teacher:", error);
        throw new Error("선생님 등록에 실패했습니다.");
    }
}

export async function deleteTeacher(id: number) {
    try {
        await prisma.teacher.delete({
            where: { id },
        });
        revalidatePath("/admin/teachers");
        revalidatePath("/lectures");
    } catch (error) {
        console.error(`Error deleting teacher ${id}:`, error);
        throw new Error("선생님 삭제에 실패했습니다.");
    }
}

export async function updateTeacher(
    id: number,
    data: { subject: string; name: string; courseName: string; duration: string; displayOrder?: number }
) {
    try {
        await prisma.teacher.update({
            where: { id },
            data: {
                ...data,
                displayOrder: data.displayOrder || 0
            },
        });
        revalidatePath("/admin/teachers");
        revalidatePath("/lectures");
        return { success: true };
    } catch (error) {
        console.error(`Error updating teacher ${id}:`, error);
        throw new Error("선생님 정보 수정에 실패했습니다.");
    }
}
