export const profileUrl = "https://github.com/kangseok0427";

const repo = (name) => `${profileUrl}/${name}`;
const mini = (name) => `${repo("mini-portfolio-projects")}/tree/main/${name}`;

export const categories = ["전체", "AI", "게임", "웹·자동화", "로봇", "실습"];

export const projects = [
    {
        id: "gaon", name: "AI VTuber 가온", category: "AI",
        description: "치지직 채팅을 받아 답변과 음성을 생성하고, 캐릭터 표정과 방송 화면에 연결하는 AI 버튜버 시스템입니다.",
        technologies: ["Python", "LangGraph", "RVC", "VTube Studio", "OBS"],
    },
    {
        id: "library", name: "도서관 방문 안내 서비스", category: "웹·자동화", context: "팀 프로젝트",
        description: "용산꿈나무도서관의 과거 입장 기록을 가공해 날짜와 시간대별 이용 통계를 보여주는 서비스입니다.",
        technologies: ["Python", "데이터 검증", "API"], repository: repo("library-congestion-service"),
    },
    {
        id: "mechanico", name: "MECHANICO", category: "게임",
        description: "C로 만든 콘솔 턴제 RPG입니다. 던전 이동, 파티와 전투를 구현했고, 외부 프로그램이 게임 상태를 읽고 명령을 보낼 수 있습니다.",
        technologies: ["C", "ncurses", "JSON"], repository: repo("MechanicoC"),
    },
    {
        id: "satellite", name: "Satellite Infection", category: "게임",
        description: "직접 기획하고 개발한 게임 프로젝트입니다.", technologies: ["C#", "Python"],
    },
    {
        id: "minecraft", name: "Minecraft AI NPC", category: "AI",
        description: "주민 NPC에 성격을 부여하고 플레이어마다 대화 기억을 따로 저장하는 마인크래프트 플러그인입니다.",
        technologies: ["Java", "Paper API", "Maven"], repository: mini("04-minecraft-ai-npc"),
    },
    {
        id: "documents", name: "문서 검색 도우미", category: "AI",
        description: "PDF와 텍스트 문서를 올리고 질문하면 관련 원문, 파일 이름, 페이지를 함께 확인할 수 있습니다.",
        technologies: ["Python", "FastAPI", "문서 검색"], repository: mini("02-document-assistant"),
    },
    {
        id: "collector", name: "상품정보 수집기", category: "웹·자동화",
        description: "상품 목록을 수집해 중복과 오류 데이터를 정리하고 Excel 파일로 내려받는 도구입니다.",
        technologies: ["Python", "FastAPI", "Excel"], repository: mini("01-product-collector"),
    },
    {
        id: "maintenance", name: "주문 API 유지보수 데모", category: "웹·자동화",
        description: "모의 주문 API에서 실패한 요청을 재시도하고 중복 주문을 걸러낸 뒤 데이터를 파일과 DB에 저장합니다.",
        technologies: ["Python", "SQLite", "CSV"], repository: mini("03-maintenance-case"),
    },
    {
        id: "discord", name: "Discord 운영 봇", category: "웹·자동화",
        description: "서버에서 회원 역할과 비공개 문의를 관리하고 운영 처리 내용을 기록하는 봇입니다.",
        technologies: ["Python", "Discord"], repository: mini("05-discord-operations-bot"),
    },
    {
        id: "webinfection", name: "브라우저 우주 슈팅", category: "게임",
        description: "우주선을 움직여 적 웨이브와 전투하는 레트로 아케이드 게임입니다. 브라우저 Canvas로 그립니다.",
        technologies: ["JavaScript", "Canvas", "CSS"], repository: repo("webinfection"),
    },
    {
        id: "robotarm", name: "Unity 로봇팔 제어", category: "로봇",
        description: "Unity에서 로봇팔 제어와 충돌 처리, 카메라 화면과 조작 HUD를 연결한 프로젝트입니다.",
        technologies: ["Unity", "C#", "XR"], repository: repo("robotarm"),
    },
    {
        id: "java-term", name: "AI 리터러시 미션 관리", category: "실습", context: "Java 기말과제",
        description: "AI 교육 미션을 등록·검색·수정·삭제하고 학습 목표와 난이도, 통과 점수를 관리하는 데스크톱 앱입니다.",
        technologies: ["Java Swing", "JDBC", "Oracle"], repository: repo("JavaTermProject"),
    },
    {
        id: "blackjack", name: "Java 블랙잭", category: "게임",
        description: "카드 덱과 딜러, 플레이어를 클래스로 구성하고 화면에서 진행하는 블랙잭 게임입니다.",
        technologies: ["Java", "객체지향"], repository: repo("BlackJackJava"),
    },
    {
        id: "streamlit", name: "점심 메뉴 고르기", category: "실습", context: "Streamlit 실습",
        description: "예산과 음식 종류, 매운 음식 허용 여부를 선택하면 조건에 맞는 메뉴를 보여줍니다.",
        technologies: ["Python", "Streamlit"], repository: repo("streamlib-lab"),
    },
    {
        id: "portfolio-first", name: "초기 포트폴리오 웹사이트", category: "웹·자동화",
        description: "HTML·CSS·JavaScript로 만든 개인 웹사이트입니다. 현재 React 포트폴리오에 앞서 작업한 버전입니다.",
        technologies: ["HTML", "CSS", "JavaScript"], repository: repo("PortfolioSite"),
    },
    {
        id: "database", name: "데이터베이스 설계 실습", category: "실습",
        description: "도서관리, 한빛마트, AI 리터러시 게임의 요구사항과 ER 다이어그램, 릴레이션 스키마 및 SQL 실습 자료입니다.",
        technologies: ["Oracle", "SQL", "ER 다이어그램"], repository: repo("DB_2026_2"),
    },
    {
        id: "study", name: "개발 수업 실습 모음", category: "실습",
        description: "C·Java·Python과 웹프로그래밍 실습을 모아둔 저장소입니다. 지금 보고 있는 포트폴리오의 React 코드도 여기에 있습니다.",
        technologies: ["React", "Java", "Python", "C"], repository: repo("Study"),
    },
];

export const relatedRepositories = [
    { name: "AutoRAG", context: "오픈소스 포크", repository: repo("AutoRAG") },
];
