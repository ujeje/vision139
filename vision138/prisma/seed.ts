import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("샘플 데이터를 생성합니다...");

    // 기존 데이터 초기화 (선택적)
    await prisma.lecture.deleteMany();
    await prisma.teacher.deleteMany();
    await prisma.notice.deleteMany();

    // 1. 공지사항 샘플
    await prisma.notice.create({
        data: {
            title: "[필독] 비전138 원격학원 시스템 그랜드 오픈 안내",
            content: "<p>안녕하세요. 비전138 프리미엄 원격학원 시스템이 새롭게 리뉴얼 되었습니다.</p><p>수강생 여러분들은 선생님별 연동 카테고리에서 고화질 VOD 강의를 즉시 시청하실 수 있습니다.</p>",
            isPinned: true,
        },
    });

    await prisma.notice.create({
        data: {
            title: "2026학년도 수능 대비 정규 커리큘럼 오픈 시간표",
            content: "<p>각 과목별 선생님들의 상세 커리큘럼은 우측 상단의 강의목록 메뉴에서 확인해 주세요!</p>",
            isPinned: false,
        },
    });

    // 2. 선생님 샘플
    const teacher1 = await prisma.teacher.create({
        data: {
            subject: "국어",
            name: "김비전",
            courseName: "2026 수능 국어 평가원 만점 완성",
            duration: "5개월 완성 / 주 2회",
        },
    });

    const teacher2 = await prisma.teacher.create({
        data: {
            subject: "수학",
            name: "이수학",
            courseName: "고난도 킬러 문항 타파 미적분 심화",
            duration: "예비고3 / 10주 특강",
        },
    });

    // 3. 강의 샘플
    await prisma.lecture.create({
        data: {
            teacherId: teacher1.id,
            title: "[김비전 국어] 1강. 문학의 기본 (시상 전개 방식과 태도)",
            youtubeUrl: "https://www.youtube.com/watch?v=8mQ4reLSZkA", // 샘플 URL
            thumbnailUrl: "https://img.youtube.com/vi/8mQ4reLSZkA/hqdefault.jpg",
            videoDuration: "45:30",
        },
    });

    await prisma.lecture.create({
        data: {
            teacherId: teacher1.id,
            title: "[김비전 국어] 2강. 독서 (비문학) 지문 구조 파악하기",
            youtubeUrl: "https://www.youtube.com/watch?v=VMBXihL3EAE",
            thumbnailUrl: "https://img.youtube.com/vi/VMBXihL3EAE/hqdefault.jpg",
            videoDuration: "50:15",
        },
    });

    await prisma.lecture.create({
        data: {
            teacherId: teacher2.id,
            title: "[이수학 수학] 미적분 오리엔테이션 및 핵심 개념 요약",
            youtubeUrl: "https://www.youtube.com/watch?v=kJQP7kiw5Fk",
            thumbnailUrl: "https://img.youtube.com/vi/kJQP7kiw5Fk/hqdefault.jpg",
            videoDuration: "1:15:00",
        },
    });

    console.log("샘플 데이터 주입이 성공적으로 완료되었습니다! 🎉");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
