import React, { useEffect, useMemo, useState } from "react";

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

const API_BASE = "http://localhost:8080/api/main";

const InfoPage: React.FC = () => {
    const [basicInfos, setBasicInfos] = useState<BasicInfo[] | null>(null);
    const [basicError, setBasicError] = useState("");

    const [applyList, setApplyList] = useState<ApplyItem[]>([]);
    const [applySort, setApplySort] = useState<"popular" | "view" | "name">(
        "popular"
    );
    const [applyError, setApplyError] = useState("");

    const formatPrice = (value: number) => value.toLocaleString("ko-KR") + "원";

    const sortLabel = useMemo(() => {
        if (applySort === "popular") return "인기 순";
        if (applySort === "view") return "조회 순";
        return "이름 순";
    }, [applySort]);

    // 기본 정보
    useEffect(() => {
        const fetchBasic = async () => {
            try {
                setBasicError("");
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
            try {
                setApplyError("");
                const res = await fetch(`${API_BASE}/apply?sort=${applySort}`);
                if (!res.ok) throw new Error();
                const data: ApplyItem[] = await res.json();
                setApplyList(data);
            } catch {
                setApplyError("신청 리스트를 불러오기 실패");
            }
        };
        fetchApply();
    }, [applySort]);

    const handleApplyClick = (item: ApplyItem) => {
        const win = window.open(item.applyUrl, "_blank");
        if (!win) alert("신청 사이트를 불러오지 못했습니다.");
    };

    return (
        <main className="content">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                    <h1 className="hero-title" style={{ marginTop: 0 }}>
                        자격증 기본 정보 및 신청
                    </h1>
                    <p className="hero-sub" style={{ marginBottom: 10 }}>
                        기본 정보 확인 후, 원하는 자격증을 바로 신청해 보세요.
                    </p>
                </div>

                <div
                    className="userchip"
                    style={{ height: "fit-content", alignSelf: "flex-start" }}
                    title="정렬 기준"
                >
                    정렬: <strong>{sortLabel}</strong>
                </div>
            </div>

            {/* ✅ 2열 카드 레이아웃 */}
            <div className="grid-2" style={{ marginTop: 18 }}>
                {/* 왼쪽: 기본 정보 */}
                <section className="panel">
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                        <h2 style={{ margin: 0 }}>기본 정보</h2>
                        <span style={{ color: "var(--muted)", fontWeight: 700 }}>
              응시료 / 최근 시험일
            </span>
                    </div>

                    <div style={{ height: 10 }} />

                    {basicError && <p style={{ margin: 0 }}>{basicError}</p>}
                    {!basicInfos && !basicError && <p style={{ margin: 0 }}>불러오는 중...</p>}

                    {basicInfos && (
                        <ul className="list">
                            {basicInfos.map((b) => (
                                <li key={b.id}>
                                    <strong>{b.name}</strong> – 응시료 {formatPrice(b.fee)} / 최근
                                    시험일:{" "}
                                    {[b.examDate1, b.examDate2, b.examDate3]
                                        .filter(Boolean)
                                        .join(", ")}
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {/* 오른쪽: 신청하기 */}
                <section className="panel">
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                        <h2 style={{ margin: 0 }}>자격증 신청하기</h2>
                        <span style={{ color: "var(--muted)", fontWeight: 700 }}>
              정렬 후 신청 버튼 클릭
            </span>
                    </div>

                    <div style={{ height: 12 }} />

                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <button
                            className="btn-ghost"
                            onClick={() => setApplySort("popular")}
                            aria-pressed={applySort === "popular"}
                            type="button"
                        >
                            인기 순
                        </button>
                        <button
                            className="btn-ghost"
                            onClick={() => setApplySort("view")}
                            aria-pressed={applySort === "view"}
                            type="button"
                        >
                            조회 순
                        </button>
                        <button
                            className="btn-ghost"
                            onClick={() => setApplySort("name")}
                            aria-pressed={applySort === "name"}
                            type="button"
                        >
                            이름 순
                        </button>
                    </div>

                    <div style={{ height: 14 }} />

                    {applyError && <p style={{ margin: 0 }}>{applyError}</p>}

                    <ul className="list" style={{ paddingLeft: 18 }}>
                        {applyList.map((a) => (
                            <li key={a.id} style={{ marginBottom: 10 }}>
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 10,
                                    }}
                                >
                                    <div>
                                        <strong>{a.name}</strong>{" "}
                                        <span style={{ color: "var(--muted)", fontWeight: 700 }}>
                      (신청 {a.popularCount} / 조회 {a.viewCount})
                    </span>
                                    </div>

                                    <button
                                        className="btn"
                                        onClick={() => handleApplyClick(a)}
                                        type="button"
                                    >
                                        신청하기
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </main>
    );
};

export default InfoPage;
