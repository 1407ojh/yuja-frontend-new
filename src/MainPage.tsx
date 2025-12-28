// src/MainPage.tsx
import React, { useEffect, useState } from "react";
import "./mainpageStyle.css";

type BasicInfo = {
    id: number;
    name: string;
    fee: number;
    examDate1?: string;
    examDate2?: string;
    examDate3?: string;
};

type ApplyItem = {
    id: number;
    name: string;
    popularCount: number;
    viewCount: number;
    applyUrl: string;
};

type CbtItem = {
    id: number;
    name: string;
    cbtUrl: string | null;
};

type BookItem = {
    id: number;
    name: string;
    price: number;
    popularCount: number;
    viewCount: number;
    buyUrl: string;
};

type MainPageProps = {
    onLogout: () => void;
};

const API_BASE = "http://localhost:8080/api/main";

// 메인 / 서브 화면 키
type ViewKey = "home" | "info" | "apply" | "cbt" | "book" | "board";

const MainPage: React.FC<MainPageProps> = ({ onLogout }) => {
    const [basicInfos, setBasicInfos] = useState<BasicInfo[] | null>(null);
    const [basicError, setBasicError] = useState("");

    const [applyList, setApplyList] = useState<ApplyItem[]>([]);
    const [applySort, setApplySort] = useState<"popular" | "view" | "name">(
        "popular"
    );

    const [cbtList, setCbtList] = useState<CbtItem[]>([]);

    const [bookList, setBookList] = useState<BookItem[]>([]);
    const [bookSort, setBookSort] = useState<"popular" | "view" | "name">(
        "popular"
    );
    const [loadingPrice, setLoadingPrice] = useState(false);
    const [priceError, setPriceError] = useState("");

    // 지금 어떤 화면을 보여줄지
    const [view, setView] = useState<ViewKey>("home");

    const formatPrice = (value: number) =>
        value.toLocaleString("ko-KR") + "원";

    // 기본 정보
    useEffect(() => {
        const fetchBasic = async () => {
            try {
                const res = await fetch(`${API_BASE}/basic-info`);
                if (!res.ok) throw new Error();
                const data: BasicInfo[] = await res.json();
                setBasicInfos(data);
            } catch {
                setBasicError("기본 정보를 불러오기 실패");
            }
        };
        fetchBasic();
    }, []);

    // 신청 리스트
    useEffect(() => {
        const fetchApply = async () => {
            const res = await fetch(`${API_BASE}/apply?sort=${applySort}`);
            const data: ApplyItem[] = await res.json();
            setApplyList(data);
        };
        fetchApply();
    }, [applySort]);

    // CBT 리스트
    useEffect(() => {
        const fetchCbt = async () => {
            const res = await fetch(`${API_BASE}/cbt`);
            const data: CbtItem[] = await res.json();
            setCbtList(data);
        };
        fetchCbt();
    }, []);

    // 문제집 리스트
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoadingPrice(true);
                setPriceError("");
                const res = await fetch(`${API_BASE}/books?sort=${bookSort}`);
                if (!res.ok) throw new Error();
                const data: BookItem[] = await res.json();
                setBookList(data);
            } catch {
                setPriceError("가격을 불러올 수 없습니다.");
            } finally {
                setLoadingPrice(false);
            }
        };
        fetchBooks();
    }, [bookSort]);

    const handleApplyClick = (item: ApplyItem) => {
        const win = window.open(item.applyUrl, "_blank");
        if (!win) alert("신청 사이트를 불러오지 못했습니다.");
    };

    const handleBuyClick = (item: BookItem) => {
        const win = window.open(item.buyUrl, "_blank");
        if (!win) alert("문제집 구매 창을 불러오지 못했습니다.");
    };

    const handleCbtClick = (item: CbtItem) => {
        if (!item.cbtUrl) {
            alert("cbt가 없는 자격증 입니다.");
            return;
        }
        const win = window.open(item.cbtUrl, "_blank");
        if (!win) alert("cbt 링크를 불러오지 못했습니다.");
    };

    // 공통 상단 바 (어느 화면에서도 동일)
    const renderTopBar = () => (
        <header className="topbar">
            <div className="brand">
                <div className="logo" aria-hidden="true">
                    <img
                        className="image"
                        src="/img/yujaPanda1.png"
                        style={{ height: "100px", width: "100px" }}
                        alt="유자 로고"
                    />
                </div>
                <span style={{ fontSize: 50 }}>유자</span>
            </div>

            <div className="right-actions">
                <button
                    className="linklike"
                    type="button"
                    onClick={() => setView("home")}
                >
                    <span style={{ fontSize: 20 }}>메인</span>
                </button>
                <button className="linklike" type="button" onClick={onLogout}>
                    <span style={{ fontSize: 20 }}>로그아웃</span>
                </button>
            </div>
        </header>
    );

    // 메인 메뉴 화면 (두 번째 사진처럼)
    const renderHome = () => (
        <main className="content">
            <section className="hero">
                <div className="hero-left">
                    <h1 className="hero-title">반가워요, 새로운 도전 응원할게요.</h1>
                    <p className="hero-sub">
                        자격증 관련 기능들을 확인하고 시작해 보세요!
                    </p>

                    <div className="main-row">
                        {/* 왼쪽 메뉴 카드들 */}
                        <div className="menu-grid" aria-label="기능 메뉴">
                            <div
                                className="menu-card"
                                onClick={() => setView("info")}
                            >
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        👤
                                    </div>
                                    <span>자격증 페이지</span>
                                </div>
                                <svg
                                    className="chev"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M9 6l6 6-6 6"
                                        stroke="#111"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <div
                                className="menu-card"
                                onClick={() => setView("book")}
                            >
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        📖
                                    </div>
                                    <span>문제집 추천</span>
                                </div>
                                <svg
                                    className="chev"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M9 6l6 6-6 6"
                                        stroke="#111"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <div
                                className="menu-card"
                                onClick={() => setView("board")}
                            >
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        ⭐
                                    </div>
                                    <span>자유게시판</span>
                                </div>
                                <svg
                                    className="chev"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M9 6l6 6-6 6"
                                        stroke="#111"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <div
                                className="menu-card"
                                style={{ marginBottom: 0 }}
                                onClick={() => setView("cbt")}
                            >
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        💭
                                    </div>
                                    <span>CBT</span>
                                </div>
                                <svg
                                    className="chev"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M9 6l6 6-6 6"
                                        stroke="#111"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>

                        {/* 오른쪽 프로필 카드 */}
                        <aside className="profile" aria-label="학생 정보">
                            <div className="panda-box">
                                <img
                                    className="image"
                                    src="/img/unknown.png"
                                    style={{ height: "80%", width: "80%" }}
                                    alt="프로필"
                                />
                            </div>

                            <div>
                                <div className="profile-name">사용자</div>
                                <p className="profile-sub">학년 / 반 / 번호</p>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </main>
    );

    // 자격증 정보/신청 화면 (메인 대신 전체 차지)
    const renderInfo = () => (
        <main className="content">
            <h1 className="hero-title" style={{ marginTop: 0 }}>
                자격증 기본 정보 및 신청
            </h1>

            <section style={{ padding: "24px 0" }}>
                <h2>기본 정보</h2>
                {basicError && <p>{basicError}</p>}
                {!basicInfos && !basicError && <p>불러오는 중...</p>}
                {basicInfos && (
                    <ul>
                        {basicInfos.map((b) => (
                            <li key={b.id}>
                                <strong>{b.name}</strong> – 응시료 {formatPrice(b.fee)} / 최근 시험일:{" "}
                                {[b.examDate1, b.examDate2, b.examDate3]
                                    .filter(Boolean)
                                    .join(", ")}
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section style={{ padding: "24px 0" }}>
                <h2>자격증 신청하기</h2>
                <div style={{ marginBottom: 12 }}>
                    <button onClick={() => setApplySort("popular")}>인기 순</button>
                    <button onClick={() => setApplySort("view")}>조회 순</button>
                    <button onClick={() => setApplySort("name")}>이름 순</button>
                </div>
                <ul>
                    {applyList.map((a) => (
                        <li key={a.id} style={{ marginBottom: 8 }}>
                            <strong>{a.name}</strong> (신청 {a.popularCount} / 조회 {a.viewCount})
                            <button
                                style={{ marginLeft: 8 }}
                                onClick={() => handleApplyClick(a)}
                            >
                                신청하기
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );

    // CBT 화면
    const renderCbt = () => (
        <main className="content">
            <h1 className="hero-title" style={{ marginTop: 0 }}>
                CBT
            </h1>
            <section style={{ padding: "24px 0" }}>
                <ul>
                    {cbtList.map((c) => (
                        <li key={c.id} style={{ marginBottom: 8 }}>
                            <strong>{c.name}</strong>
                            <button
                                style={{ marginLeft: 8 }}
                                onClick={() => handleCbtClick(c)}
                            >
                                CBT 보러가기 (새 창)
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );

    // 문제집 화면
    const renderBooks = () => (
        <main className="content">
            <h1 className="hero-title" style={{ marginTop: 0 }}>
                문제집 추천
            </h1>
            <section style={{ padding: "24px 0" }}>
                <div style={{ marginBottom: 12 }}>
                    <button onClick={() => setBookSort("popular")}>인기 순</button>
                    <button onClick={() => setBookSort("view")}>조회 순</button>
                    <button onClick={() => setBookSort("name")}>이름 순</button>
                </div>

                {loadingPrice && <p>로딩 중...</p>}
                {priceError && <p>{priceError}</p>}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: 16,
                    }}
                >
                    {bookList.map((b) => (
                        <div
                            key={b.id}
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: 8,
                                padding: 16,
                                background: "#fff",
                                color: "#111",
                            }}
                        >
                            <h3>{b.name}</h3>
                            <p>가격: {formatPrice(b.price)} (항상 바뀔 수 있음)</p>
                            <p>
                                인기 {b.popularCount} / 조회 {b.viewCount}
                            </p>
                            <button onClick={() => handleBuyClick(b)}>구매하기</button>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );

    // 자유게시판 화면 (자리만)
    const renderBoard = () => (
        <main className="content">
            <h1 className="hero-title" style={{ marginTop: 0 }}>
                자유게시판
            </h1>
            <section style={{ padding: "24px 0" }}>
                <p>자유게시판 기능은 추후 추가 예정입니다.</p>
            </section>
        </main>
    );

    // 현재 view 에 따라 어떤 화면을 보여줄지
    const renderBody = () => {
        if (view === "home") return renderHome();
        if (view === "info") return renderInfo();
        if (view === "cbt") return renderCbt();
        if (view === "book") return renderBooks();
        if (view === "board") return renderBoard();
        return renderHome();
    };

    return (
        <div className="wrap">
            <div className="shell">
                {renderTopBar()}
                {renderBody()}
            </div>
        </div>
    );
};

export default MainPage;
