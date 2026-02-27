"use client";

import { useEffect, useState } from "react";
import { getTeachers, createTeacher, deleteTeacher, updateTeacher } from "@/app/actions/teacher";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminTeachersPage() {
    const [teachers, setTeachers] = useState<any[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 수정 모드 관리 상태
    const [editingId, setEditingId] = useState<number | null>(null);
    const [formData, setFormData] = useState({ subject: "", name: "", courseName: "", duration: "", displayOrder: 0 });

    async function loadTeachers() {
        const data = await getTeachers();
        setTeachers(data);
    }

    useEffect(() => {
        loadTeachers();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === "displayOrder" ? parseInt(value) || 0 : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formData.subject || !formData.name || !formData.courseName) {
            alert("주요 정보를 모두 입력해주세요.");
            return;
        }

        try {
            setIsSubmitting(true);
            if (editingId) {
                // 수정 모드
                await updateTeacher(editingId, formData);
                alert("선생님 정보가 수정되었습니다.");
            } else {
                // 신규 등록 모드
                await createTeacher(formData);
                alert("선생님이 등록되었습니다.");
            }

            setFormData({ subject: "", name: "", courseName: "", duration: "", displayOrder: 0 });
            setEditingId(null);
            await loadTeachers();
        } catch (error) {
            console.error(error);
            alert("처리 중 오류가 발생했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEditClick = (teacher: any) => {
        setEditingId(teacher.id);
        setFormData({
            subject: teacher.subject,
            name: teacher.name,
            courseName: teacher.courseName,
            duration: teacher.duration || "",
            displayOrder: teacher.displayOrder || 0,
        });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setFormData({ subject: "", name: "", courseName: "", duration: "", displayOrder: 0 });
    };

    const handleDelete = async (id: number) => {
        if (!confirm("정말 삭제하시겠습니까? 등록된 모든 강의도 삭제(Cascade)됩니다.")) return;
        try {
            await deleteTeacher(id);
            if (editingId === id) handleCancelEdit();
            await loadTeachers();
        } catch {
            alert("삭제 실패");
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">선생님 관리</h1>
                <p className="text-slate-500 mt-2">학원 강사진을 등록하고 정보 및 커리큘럼을 수정합니다.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* 등록/수정 폼 */}
                <div className="md:col-span-1 h-fit bg-white p-6 border-t-2 border-b border-slate-900 transition-all">
                    <h2 className={`text-xl font-bold mb-6 ${editingId ? "text-slate-800" : ""}`}>
                        {editingId ? "선생님 정보 수정" : "신규 선생님 등록"}
                    </h2>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <Label>과목</Label>
                            <Input name="subject" value={formData.subject} onChange={handleChange} placeholder="국어, 수학, 영어 등" />
                        </div>
                        <div className="space-y-2">
                            <Label>이름</Label>
                            <Input name="name" value={formData.name} onChange={handleChange} placeholder="홍길동" />
                        </div>
                        <div className="space-y-2">
                            <Label>대표 커리큘럼(과정명)</Label>
                            <Input name="courseName" value={formData.courseName} onChange={handleChange} placeholder="2025 수능 파이널" />
                        </div>
                        <div className="space-y-2">
                            <Label>강의 기간</Label>
                            <Input name="duration" value={formData.duration} onChange={handleChange} placeholder="2개월, 주 2회 등" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label>노출 순서</Label>
                                <span className="text-[10px] text-slate-400 font-medium">*작은 숫자 우선</span>
                            </div>
                            <Input type="number" name="displayOrder" value={formData.displayOrder} onChange={handleChange} placeholder="0" />
                        </div>

                        <div className="pt-2 flex flex-col gap-2">
                            <Button type="submit" disabled={isSubmitting} className={`w-full rounded-none font-bold ${editingId ? "bg-slate-700 hover:bg-slate-600" : "bg-slate-900 hover:bg-slate-800"}`}>
                                {isSubmitting ? "처리 중..." : (editingId ? "수정 완료" : "신규 등록")}
                            </Button>
                            {editingId && (
                                <Button type="button" variant="outline" onClick={handleCancelEdit} disabled={isSubmitting} className="rounded-none font-bold">
                                    수정 취소
                                </Button>
                            )}
                        </div>
                    </form>
                </div>

                {/* 선생님 목록 */}
                <div className="md:col-span-2 bg-white border-t-2 border-b border-slate-900 overflow-hidden lg:overflow-visible">
                    <Table>
                        <TableHeader className="bg-slate-50 border-b border-slate-200">
                            <TableRow>
                                <TableHead className="w-16">순서</TableHead>
                                <TableHead>과목</TableHead>
                                <TableHead>이름</TableHead>
                                <TableHead>과정명</TableHead>
                                <TableHead className="text-right">관리</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {teachers.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-32 text-slate-500">
                                        등록된 선생님이 없습니다.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                teachers.map((teacher) => (
                                    <TableRow key={teacher.id} className={editingId === teacher.id ? "bg-slate-50/50" : ""}>
                                        <TableCell className="text-center font-medium text-slate-400">{teacher.displayOrder}</TableCell>
                                        <TableCell className="font-semibold text-slate-800">{teacher.subject}</TableCell>
                                        <TableCell className="font-bold text-slate-900">{teacher.name}</TableCell>
                                        <TableCell className="text-slate-600">{teacher.courseName}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-1">
                                                <Button type="button" variant="ghost" size="sm" onClick={() => handleEditClick(teacher)} className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-sm">
                                                    수정
                                                </Button>
                                                <Button type="button" variant="ghost" size="sm" onClick={() => handleDelete(teacher.id)} className="text-red-500 hover:text-red-600 hover:bg-red-50 rounded-sm">
                                                    삭제
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
