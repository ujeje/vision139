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
        <div className="min-h-screen bg-background pt-32 pb-32 md:py-32 px-4 flex justify-center">
            <div className="w-full max-w-[700px] animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* 상단 헤더 */}
                <div className="text-center mb-10 md:mb-12">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[11px] md:text-[13px] font-bold mb-4 tracking-wider">MEMBER JOIN</span>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 mb-3">회원가입</h1>
                    <p className="text-slate-500 text-sm md:text-base font-medium tracking-tight whitespace-normal md:whitespace-nowrap">비전138만의 하이엔드 관리 서비스를 경험해 보세요</p>
                </div>

                <div className="bg-white rounded-[2rem] md:rounded-[3rem] soft-shadow border border-slate-100 overflow-hidden text-sm">
                    {/* 기본정보 섹션 */}
                    <div className="p-6 md:p-14 space-y-10 md:space-y-12">
                        <div className="relative">
                            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Step 01. 기본정보 입력</h2>
                            <div className="absolute -bottom-2 left-0 w-10 md:w-12 h-1 bg-primary rounded-full"></div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">

                            {/* 아이디 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-center gap-2 md:gap-6">
                                <Label htmlFor="userid" className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px]">아이디 <span className="text-primary">*</span></Label>
                                <div className="flex gap-2 md:gap-3">
                                    <Input id="userid" value={formData.userid} onChange={handleChange} placeholder="영문, 숫자 4자 이상" className="flex-1 h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 bg-slate-50/50" />
                                    <Button type="button" variant="outline" className="shrink-0 h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 font-bold border-slate-200 hover:bg-slate-50 shadow-sm" onClick={() => alert("사용 가능한 아이디입니다.")}>
                                        중복검사
                                    </Button>
                                </div>
                            </div>

                            {/* 비밀번호 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-center gap-2 md:gap-6">
                                <Label htmlFor="password" className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px]">비밀번호 <span className="text-primary">*</span></Label>
                                <Input id="password" type="password" value={formData.password} onChange={handleChange} placeholder="영문, 숫자, 특수문자 조합 8자~15자" className="h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 bg-slate-50/50" />
                            </div>

                            {/* 비밀번호 확인 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-center gap-2 md:gap-6">
                                <Label htmlFor="passwordConfirm" className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px]">비밀번호 확인 <span className="text-primary">*</span></Label>
                                <Input id="passwordConfirm" type="password" value={formData.passwordConfirm} onChange={handleChange} placeholder="비밀번호를 한번 더 입력하세요" className="h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 bg-slate-50/50" />
                            </div>

                            <div className="h-px bg-slate-100 my-4 md:my-6"></div>

                            {/* 이름 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-center gap-2 md:gap-6">
                                <Label htmlFor="name" className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px]">이름 <span className="text-primary">*</span></Label>
                                <Input id="name" value={formData.name} onChange={handleChange} placeholder="성함을 입력하세요" className="h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 bg-slate-50/50" />
                            </div>

                            {/* 생년월일 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-center gap-2 md:gap-6">
                                <Label htmlFor="birthDate" className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px]">생년월일 <span className="text-primary">*</span></Label>
                                <Input id="birthDate" value={formData.birthDate} onChange={handleChange} placeholder="예: 20050115" className="h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 bg-slate-50/50" />
                            </div>

                            {/* 휴대폰 번호 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-start gap-2 md:gap-6">
                                <Label htmlFor="phone" className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px] md:pt-4">휴대폰 번호 <span className="text-primary">*</span></Label>
                                <div className="space-y-2 md:space-y-3 flex-1">
                                    <div className="flex gap-2 md:gap-3">
                                        <Input id="phone" value={formData.phone} onChange={handleChange} placeholder="'-' 제외 숫자만 입력" className="flex-1 h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 bg-slate-50/50" />
                                        <Button type="button" className="bg-slate-700 hover:bg-slate-800 text-white shrink-0 h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 font-bold shadow-md" onClick={() => alert("인증번호가 발송되었습니다.")}>
                                            인증번호
                                        </Button>
                                    </div>
                                    <Input id="authCode" value={formData.authCode} onChange={handleChange} placeholder="인증번호 6자리 입력" className="w-full h-12 md:h-14 rounded-xl md:rounded-2xl px-4 md:px-6 bg-slate-100 placeholder:text-slate-400" />
                                </div>
                            </div>

                            {/* 성별 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-center gap-3 md:gap-6 pt-2">
                                <Label className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px]">성별 <span className="text-primary">*</span></Label>
                                <RadioGroup value={formData.gender} onValueChange={handleGenderChange} className="flex gap-6 md:gap-8">
                                    <div className="flex items-center space-x-2 md:space-x-3">
                                        <RadioGroupItem value="남" id="gender-m" className="border-primary text-primary w-5 h-5" />
                                        <Label htmlFor="gender-m" className="cursor-pointer font-bold text-slate-700 text-[15px]">남성</Label>
                                    </div>
                                    <div className="flex items-center space-x-2 md:space-x-3">
                                        <RadioGroupItem value="여" id="gender-f" className="border-primary text-primary w-5 h-5" />
                                        <Label htmlFor="gender-f" className="cursor-pointer font-bold text-slate-700 text-[15px]">여성</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            {/* 두각 재원 여부 */}
                            <div className="flex flex-col md:grid md:grid-cols-[140px_1fr] md:items-center gap-3 md:gap-6 pt-6 border-t border-slate-50">
                                <Label className="text-slate-500 font-bold text-left md:text-right text-[14px] md:text-[15px]">재원 여부 <span className="text-primary">*</span></Label>
                                <RadioGroup value={formData.enrollmentStatus} onValueChange={handleEnrollmentChange} className="flex flex-wrap gap-4 md:gap-6">
                                    <div className="flex items-center space-x-2 md:space-x-3">
                                        <RadioGroupItem value="없음" id="enroll-none" className="w-5 h-5" />
                                        <Label htmlFor="enroll-none" className="cursor-pointer font-bold text-slate-700 text-[15px]">해당없음</Label>
                                    </div>
                                    <div className="flex items-center space-x-2 md:space-x-3">
                                        <RadioGroupItem value="재원 했었음" id="enroll-past" className="w-5 h-5" />
                                        <Label htmlFor="enroll-past" className="cursor-pointer font-bold text-slate-700 text-[15px]">과거 재원생</Label>
                                    </div>
                                    <div className="flex items-center space-x-2 md:space-x-3">
                                        <RadioGroupItem value="재원 중" id="enroll-now" className="w-5 h-5" />
                                        <Label htmlFor="enroll-now" className="cursor-pointer font-bold text-slate-700 text-[15px]">현재 재원생</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            {/* 약관 동의 */}
                            <div className="pt-8 md:pt-12">
                                <div className="relative mb-6 md:mb-8">
                                    <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Step 02. 약관 동의</h2>
                                    <div className="absolute -bottom-2 left-0 w-10 md:w-12 h-1 bg-primary rounded-full"></div>
                                </div>
                                <div className="space-y-4 rounded-2xl md:rounded-3xl border border-slate-100 p-5 md:p-8 bg-slate-50/80">

                                    {/* 전체 동의 */}
                                    <div className="flex items-center space-x-3 md:space-x-4 pb-4 md:pb-6 border-b border-slate-200">
                                        <Checkbox id="terms-all" checked={terms.all} onCheckedChange={(val) => handleTermsChange("all", val as boolean)} className="w-5 h-5 md:w-6 md:h-6 rounded-md border-primary" />
                                        <Label htmlFor="terms-all" className="font-black text-base md:text-lg cursor-pointer text-slate-900 leading-tight">
                                            전체 약관에 모두 동의합니다.
                                        </Label>
                                    </div>

                                    {/* 개별 동의 */}
                                    <div className="space-y-4 md:space-y-5 pt-2 md:pt-4">
                                        {[
                                            { id: 'service', label: '이용약관 동의 (필수)' },
                                            { id: 'privacy', label: '개인정보 수집 및 이용 동의 (필수)' },
                                            { id: 'marketing', label: '마케팅 정보 동의 (선택)' }
                                        ].map((item) => (
                                            <div key={item.id} className="flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <Checkbox
                                                        id={`terms-${item.id}`}
                                                        checked={terms[item.id as keyof typeof terms]}
                                                        onCheckedChange={(val) => handleTermsChange(item.id as keyof typeof terms, val as boolean)}
                                                        className="w-4 h-4 md:w-5 md:h-5 rounded-[4px] border-slate-300"
                                                    />
                                                    <Label htmlFor={`terms-${item.id}`} className="cursor-pointer font-bold text-slate-600 text-[13px] md:text-[15px]">{item.label}</Label>
                                                </div>
                                                <button type="button" className="text-[11px] md:text-xs font-bold text-slate-400 hover:text-primary transition-colors whitespace-nowrap">자세히 보기</button>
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
