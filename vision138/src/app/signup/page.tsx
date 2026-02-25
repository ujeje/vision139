"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

export default function SignupPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        userid: "",
        password: "",
        passwordConfirm: "",
        name: "",
        birthDate: "",
        phone: "",
        authCode: "",
        gender: "남",
        enrollmentStatus: "없음",
    });

    const [terms, setTerms] = useState({
        all: false,
        service: false,
        privacy: false,
        marketing: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleGenderChange = (val: string) => setFormData(p => ({ ...p, gender: val }));
    const handleEnrollmentChange = (val: string) => setFormData(p => ({ ...p, enrollmentStatus: val }));

    const handleTermsChange = (checkId: keyof typeof terms, checked: boolean) => {
        if (checkId === "all") {
            setTerms({ all: checked, service: checked, privacy: checked, marketing: checked });
        } else {
            const newTerms = { ...terms, [checkId]: checked };
            newTerms.all = newTerms.service && newTerms.privacy && newTerms.marketing;
            setTerms(newTerms);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.userid || !formData.password || !formData.passwordConfirm || !formData.phone) {
            alert("모든 정보를 정확하게 입력해주세요.");
            return;
        }

        if (formData.password !== formData.passwordConfirm) {
            alert("비밀번호가 일치하지 않습니다.");
            return;
        }

        if (!terms.service || !terms.privacy) {
            alert("필수 약관에 동의해주셔야 가입이 가능합니다.");
            return;
        }

        alert("비전138 원격학원 회원가입이 성공적으로 신청 완료되었습니다!");
        router.push("/login");
    };

    return (
        <div className="min-h-screen bg-background py-32 px-4 flex justify-center">
            <div className="w-full max-w-[700px] animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* 상단 헤더 */}
                <div className="text-center mb-12">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[13px] font-bold mb-4 tracking-wider">MEMBER JOIN</span>
                    <h1 className="text-5xl font-black tracking-tighter text-slate-900 mb-3">회원가입</h1>
                    <p className="text-slate-500 font-medium tracking-tight whitespace-nowrap overflow-hidden">비전138만의 하이엔드 관리 서비스를 경험해 보세요</p>
                </div>

                <div className="bg-white rounded-[3rem] soft-shadow border border-slate-100 overflow-hidden text-sm">
                    {/* 기본정보 섹션 */}
                    <div className="p-10 md:p-14 space-y-12">
                        <div className="relative">
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Step 01. 기본정보 입력</h2>
                            <div className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">

                            {/* 아이디 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6">
                                <Label htmlFor="userid" className="text-slate-500 font-bold text-right text-[15px]">아이디 <span className="text-primary">*</span></Label>
                                <div className="flex gap-3">
                                    <Input id="userid" value={formData.userid} onChange={handleChange} placeholder="영문, 숫자 4자 이상" className="flex-1 h-14 rounded-2xl px-6 bg-slate-50/50" />
                                    <Button type="button" variant="outline" className="shrink-0 h-14 rounded-2xl px-6 font-bold border-slate-200 hover:bg-slate-50" onClick={() => alert("사용 가능한 아이디입니다.")}>
                                        중복검사
                                    </Button>
                                </div>
                            </div>

                            {/* 비밀번호 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6">
                                <Label htmlFor="password" className="text-slate-500 font-bold text-right text-[15px]">비밀번호 <span className="text-primary">*</span></Label>
                                <Input id="password" type="password" value={formData.password} onChange={handleChange} placeholder="영문, 숫자, 특수문자 조합 8자~15자" className="h-14 rounded-2xl px-6 bg-slate-50/50" />
                            </div>

                            {/* 비밀번호 확인 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6">
                                <Label htmlFor="passwordConfirm" className="text-slate-500 font-bold text-right text-[15px]">비밀번호 확인 <span className="text-primary">*</span></Label>
                                <Input id="passwordConfirm" type="password" value={formData.passwordConfirm} onChange={handleChange} placeholder="비밀번호를 한번 더 입력하세요" className="h-14 rounded-2xl px-6 bg-slate-50/50" />
                            </div>

                            <div className="h-px bg-slate-100 my-4"></div>

                            {/* 이름 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6">
                                <Label htmlFor="name" className="text-slate-500 font-bold text-right text-[15px]">실명 이름 <span className="text-primary">*</span></Label>
                                <Input id="name" value={formData.name} onChange={handleChange} placeholder="성함을 입력하세요" className="h-14 rounded-2xl px-6 bg-slate-50/50" />
                            </div>

                            {/* 생년월일 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6">
                                <Label htmlFor="birthDate" className="text-slate-500 font-bold text-right text-[15px]">생년월일 <span className="text-primary">*</span></Label>
                                <Input id="birthDate" value={formData.birthDate} onChange={handleChange} placeholder="예: 20050115" className="h-14 rounded-2xl px-6 bg-slate-50/50" />
                            </div>

                            {/* 휴대폰 번호 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6">
                                <Label htmlFor="phone" className="text-slate-500 font-bold text-right text-[15px]">휴대폰 번호 <span className="text-primary">*</span></Label>
                                <div className="space-y-3">
                                    <div className="flex gap-3">
                                        <Input id="phone" value={formData.phone} onChange={handleChange} placeholder="'-' 제외 숫자만 입력" className="flex-1 h-14 rounded-2xl px-6 bg-slate-50/50" />
                                        <Button type="button" className="bg-slate-700 hover:bg-slate-800 text-white shrink-0 h-14 rounded-2xl px-6 font-bold" onClick={() => alert("인증번호가 발송되었습니다.")}>
                                            인증번호
                                        </Button>
                                    </div>
                                    <Input id="authCode" value={formData.authCode} onChange={handleChange} placeholder="인증번호 6자리 입력" className="flex-1 h-14 rounded-2xl px-6 bg-slate-100" />
                                </div>
                            </div>

                            {/* 성별 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6">
                                <Label className="text-slate-500 font-bold text-right text-[15px]">성별 <span className="text-primary">*</span></Label>
                                <RadioGroup value={formData.gender} onValueChange={handleGenderChange} className="flex gap-8">
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value="남" id="gender-m" className="border-primary text-primary" />
                                        <Label htmlFor="gender-m" className="cursor-pointer font-bold text-slate-700">남성</Label>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value="여" id="gender-f" className="border-primary text-primary" />
                                        <Label htmlFor="gender-f" className="cursor-pointer font-bold text-slate-700">여성</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            {/* 두각 재원 여부 */}
                            <div className="grid grid-cols-[140px_1fr] items-center gap-6 pt-6 border-t border-slate-50">
                                <Label className="text-slate-500 font-bold text-right text-[15px]">재원 여부 <span className="text-primary">*</span></Label>
                                <RadioGroup value={formData.enrollmentStatus} onValueChange={handleEnrollmentChange} className="flex flex-wrap gap-6">
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value="없음" id="enroll-none" />
                                        <Label htmlFor="enroll-none" className="cursor-pointer font-bold text-slate-700">해당없음</Label>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value="재원 했었음" id="enroll-past" />
                                        <Label htmlFor="enroll-past" className="cursor-pointer font-bold text-slate-700">과거 재원생</Label>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value="재원 중" id="enroll-now" />
                                        <Label htmlFor="enroll-now" className="cursor-pointer font-bold text-slate-700">현재 재원생</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            {/* 약관 동의 */}
                            <div className="pt-12">
                                <div className="relative mb-8">
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Step 02. 약관 동의</h2>
                                    <div className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></div>
                                </div>
                                <div className="space-y-4 rounded-3xl border border-slate-100 p-8 bg-slate-50/80">

                                    {/* 전체 동의 */}
                                    <div className="flex items-center space-x-4 pb-6 border-b border-slate-200">
                                        <Checkbox id="terms-all" checked={terms.all} onCheckedChange={(val) => handleTermsChange("all", val as boolean)} className="w-5 h-5 rounded-md border-primary" />
                                        <Label htmlFor="terms-all" className="font-black text-lg cursor-pointer text-slate-900">
                                            전체 약관에 모두 동의합니다.
                                        </Label>
                                    </div>

                                    {/* 개별 동의 */}
                                    <div className="space-y-5 pt-4">
                                        {[
                                            { id: 'service', label: '이용약관 동의 (필수)' },
                                            { id: 'privacy', label: '개인정보 수집 및 이용 동의 (필수)' },
                                            { id: 'marketing', label: '마케팅 정보 수신 동의 (선택)' }
                                        ].map((item) => (
                                            <div key={item.id} className="flex items-center justify-between">
                                                <div className="flex items-center space-x-4">
                                                    <Checkbox
                                                        id={`terms-${item.id}`}
                                                        checked={terms[item.id as keyof typeof terms]}
                                                        onCheckedChange={(val) => handleTermsChange(item.id as keyof typeof terms, val as boolean)}
                                                        className="w-5 h-5 rounded-md"
                                                    />
                                                    <Label htmlFor={`terms-${item.id}`} className="cursor-pointer font-bold text-slate-600 text-[15px]">{item.label}</Label>
                                                </div>
                                                <button type="button" className="text-xs font-bold text-slate-400 hover:text-primary transition-colors">자세히 보기</button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* 제출 버튼 영역 */}
                            <div className="pt-8 flex flex-col gap-4">
                                <Button type="submit" className="w-full h-18 text-xl font-bold bg-primary hover:bg-primary/90 text-white rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95">
                                    회원가입 완료하기
                                </Button>
                                <Button type="button" variant="ghost" className="w-full h-14 text-sm font-bold text-slate-400 hover:text-slate-600" onClick={() => router.back()}>
                                    이전 단계로 돌아가기
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
