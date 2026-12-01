import { useEffect, useState } from "react";
import heroImage from "./assets/studio-wave.webp";
import { categories, profileUrl, projects, relatedRepositories } from "./projects";
import "./Portfolio.css";

const pages = [
    { id: "home", label: "홈", Component: HomePage },
    { id: "about", label: "소개", Component: AboutPage },
    { id: "projects", label: "프로젝트", Component: ProjectsPage },
];

const selectedProjects = projects.slice(0, 3);
const categoryClass = { AI: "ai", 게임: "game", "웹·자동화": "web", 로봇: "robot", 실습: "lab" };

function activePage() {
    return pages.find((page) => page.id === window.location.hash.slice(1)) ?? pages[0];
}

function ExternalLink({ children, href, className }) {
    return (
        <a className={className} href={href} target="_blank" rel="noreferrer">
            {children} <span aria-hidden="true">↗</span>
        </a>
    );
}

function ProjectCard({ project, heading: Heading }) {
    return (
        <li className={`portfolio-project portfolio-project--${categoryClass[project.category]}`}>
            <article>
                <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    {project.context && <span>{project.context}</span>}
                </div>
                <Heading>{project.name}</Heading>
                <p className="project-description">{project.description}</p>
                <ul className="project-tech" aria-label="사용 기술">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                {project.repository && (
                    <ExternalLink className="project-link" href={project.repository}>
                        GitHub <span className="portfolio-sr-only">· {project.name}</span>
                    </ExternalLink>
                )}
            </article>
        </li>
    );
}

function ProjectGrid({ items, label, heading = "h3" }) {
    return (
        <ul className="portfolio-projects" aria-label={label}>
            {items.map((project) => <ProjectCard key={project.id} project={project} heading={heading} />)}
        </ul>
    );
}

function HomePage() {
    return (
        <div className="portfolio-shell">
            <section className="portfolio-hero" aria-labelledby="home-heading">
                <div className="portfolio-hero-content">
                    <p className="portfolio-eyebrow">강석현 · 개발자 포트폴리오</p>
                    <h1 id="home-heading">대화하는 AI와<br />게임을 만듭니다<span>.</span></h1>
                    <p className="portfolio-lead">채팅에 답하고 말하는 AI 캐릭터부터 직접 조작하는 게임까지, 작동하는 프로그램을 만들고 기록합니다.</p>
                    <div className="portfolio-actions">
                        <a className="portfolio-button portfolio-button--primary" href="#projects">프로젝트 보기 <span aria-hidden="true">→</span></a>
                        <ExternalLink className="portfolio-button" href={profileUrl}>GitHub</ExternalLink>
                    </div>
                </div>
                <img className="portfolio-hero-image" src={heroImage} width="1320" height="990" alt="보라색 음성 파형이 담긴 유리 큐브와 개발 작업대" fetchPriority="high" />
            </section>

            <section className="portfolio-section" aria-labelledby="featured-heading">
                <div className="portfolio-section-title">
                    <h2 id="featured-heading">대표 프로젝트</h2>
                    <a className="portfolio-text-link" href="#projects">전체 프로젝트 <span aria-hidden="true">→</span></a>
                </div>
                <ProjectGrid items={selectedProjects} label="대표 프로젝트" />
            </section>
        </div>
    );
}

function AboutPage() {
    return (
        <section className="portfolio-shell portfolio-subpage" aria-labelledby="about-heading">
            <header className="portfolio-page-heading">
                <p className="portfolio-eyebrow">강석현</p>
                <h1 id="about-heading">개발자 소개</h1>
                <p className="portfolio-lead">인공지능소프트웨어학과에서 AI와 소프트웨어를 공부하며, 대화 시스템과 인터랙티브 프로그램을 개발합니다.</p>
            </header>
            <div className="portfolio-about">
                <article>
                    <h2>AI 캐릭터와 음성</h2>
                    <p>가온을 만들며 채팅 입력, 대화 답변, 음성 합성, 캐릭터 표정을 하나의 방송 흐름으로 연결했습니다.</p>
                    <p className="about-tools">Python · LangGraph · RVC · OBS</p>
                </article>
                <article>
                    <h2>게임과 상호작용</h2>
                    <p>Unity, C#, C로 게임의 조작과 상호작용을 구현했습니다. MECHANICO에서는 외부 프로그램이 게임을 조작할 수 있는 인터페이스도 만들었습니다.</p>
                    <p className="about-tools">Unity · C# · C · ncurses</p>
                </article>
                <article>
                    <h2>웹과 업무 자동화</h2>
                    <p>자료 수집, 문서 검색, API 연동과 데이터 정리를 다뤘습니다. 도서관 방문 안내는 팀 프로젝트로 진행했습니다.</p>
                    <p className="about-tools">React · FastAPI · SQLite · Excel</p>
                </article>
            </div>
            <a className="portfolio-text-link" href="#projects">프로젝트 보기 <span aria-hidden="true">→</span></a>
        </section>
    );
}

function ProjectsPage() {
    const [category, setCategory] = useState("전체");
    const [search, setSearch] = useState("");
    const query = search.trim().toLocaleLowerCase("ko-KR");
    const visible = projects.filter((project) => {
        const matchesCategory = category === "전체" || project.category === category;
        const searchText = [project.name, project.category, project.description, ...project.technologies].join(" ").toLocaleLowerCase("ko-KR");
        return matchesCategory && searchText.includes(query);
    });

    return (
        <section className="portfolio-shell portfolio-subpage" aria-labelledby="projects-heading">
            <header className="portfolio-page-heading">
                <h1 id="projects-heading">프로젝트</h1>
                <p className="portfolio-lead">개인 개발과 팀 프로젝트, 수업 실습을 모았습니다.</p>
            </header>
            <div className="portfolio-project-tools">
                <div className="portfolio-filters" role="group" aria-label="프로젝트 분류">
                    {categories.map((name) => (
                        <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
                    ))}
                </div>
                <label className="portfolio-search">
                    <span className="portfolio-sr-only">프로젝트 검색</span>
                    <input type="search" placeholder="프로젝트 이름 또는 기술" value={search} onChange={(event) => setSearch(event.target.value)} />
                </label>
            </div>
            <p className="portfolio-result" role="status">프로젝트 {visible.length}개</p>
            {visible.length ? <ProjectGrid items={visible} label={`${category} 프로젝트`} heading="h2" /> : (
                <div className="portfolio-empty">
                    <p>검색 조건에 맞는 프로젝트가 없어요.</p>
                    <button className="portfolio-button" type="button" onClick={() => { setSearch(""); setCategory("전체"); }}>검색과 필터 초기화</button>
                </div>
            )}
            <aside className="portfolio-related" aria-labelledby="related-heading">
                <h2 id="related-heading">관련 GitHub 저장소</h2>
                {relatedRepositories.map(({ name, repository, context }) => (
                    <p key={name}><ExternalLink href={repository}>{name}</ExternalLink><span>{context}</span></p>
                ))}
            </aside>
        </section>
    );
}

export default function Portfolio() {
    const [page, setPage] = useState(activePage);

    useEffect(() => {
        function onNavigation() { setPage(activePage()); }
        window.addEventListener("hashchange", onNavigation);
        return () => window.removeEventListener("hashchange", onNavigation);
    }, []);

    useEffect(() => {
        document.title = `${page.label} | 강석현 포트폴리오`;
        window.scrollTo(0, 0);
    }, [page]);

    const Page = page.Component;
    return (
        <div className="portfolio">
            <header className="portfolio-header">
                <div className="portfolio-shell portfolio-header-inner">
                    <a className="portfolio-brand" href="#home" aria-label="강석현 포트폴리오 홈">ksh<span>.</span></a>
                    <nav aria-label="주 메뉴">
                        {pages.map(({ id, label }) => (
                            <a key={id} href={`#${id}`} aria-current={page.id === id ? "page" : undefined}>{label}</a>
                        ))}
                    </nav>
                    <ExternalLink className="portfolio-header-github" href={profileUrl}>GitHub</ExternalLink>
                </div>
            </header>
            <main><Page /></main>
            <footer className="portfolio-footer">
                <div className="portfolio-shell portfolio-footer-inner">
                    <p>강석현 <span>개발자 포트폴리오</span></p>
                    <ExternalLink href={profileUrl}>GitHub</ExternalLink>
                </div>
            </footer>
        </div>
    );
}
