// src/pages/CbtPage.tsx
import React, { useEffect, useMemo, useState } from "react";

type Question = {
    id: number;
    question: string;
    choices: string[]; // ["보기1","보기2","보기3","보기4"]
    answerIndex: number; // 0~3
};

const API_BASE = "http://localhost:8080/api/main";

const CbtPage: React.FC = () => {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [selected, setSelected] = useState<Record<number, number>>({}); // questionId -> choiceIndex
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                setError("");
                setLoading(true);

                // 백엔드가 이미 CBT 문제 제공 API가 있다면 여기에 맞추면 됨
                const res = await fetch(`${API_BASE}/cbt`);
                if (!res.ok) throw new Error();
                const data: Question[] = await res.json();
                setQuestions(data);
            } catch {
                setError("CBT 문제를 불러오기 실패");
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, []);

    const score = useMemo(() => {
        if (!submitted) return 0;
        return questions.reduce((acc, q) => {
            const pick = selected[q.id];
            return acc + (pick === q.answerIndex ? 1 : 0);
        }, 0);
    }, [questions, selected, submitted]);

    const total = questions.length;

    const handleReset = () => {
        setSelected({});
        setSubmitted(false);
    };

    return (
        <main className="content">
            <h1 className="hero-title" style={{ marginTop: 0 }}>
                CBT
            </h1>

            {loading && <p>불러오는 중...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && total === 0 && <p>문제가 없습니다.</p>}

            {!loading && !error && total > 0 && (
                <>
                    <div style={{ margin: "12px 0 18px", display: "flex", gap: 8 }}>
                        {!submitted ? (
                            <button onClick={() => setSubmitted(true)}>제출</button>
                        ) : (
                            <>
                                <button onClick={handleReset}>다시 풀기</button>
                                <div style={{ padding: "8px 0" }}>
                                    점수: {score} / {total}
                                </div>
                            </>
                        )}
                    </div>

                    <ol style={{ paddingLeft: 18 }}>
                        {questions.map((q) => (
                            <li key={q.id} style={{ marginBottom: 18 }}>
                                <div style={{ fontWeight: 700, marginBottom: 8 }}>
                                    {q.question}
                                </div>

                                <div style={{ display: "grid", gap: 6 }}>
                                    {q.choices.map((c, idx) => {
                                        const checked = selected[q.id] === idx;

                                        let bg = "transparent";
                                        if (submitted) {
                                            if (idx === q.answerIndex) bg = "#d1ffd7"; // 정답
                                            if (checked && idx !== q.answerIndex) bg = "#ffd6d6"; // 오답 선택
                                        }

                                        return (
                                            <label
                                                key={idx}
                                                style={{
                                                    display: "flex",
                                                    gap: 8,
                                                    alignItems: "center",
                                                    padding: "8px 10px",
                                                    borderRadius: 10,
                                                    border: "1px solid #ddd",
                                                    background: bg,
                                                    cursor: submitted ? "default" : "pointer",
                                                }}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`q-${q.id}`}
                                                    checked={checked}
                                                    disabled={submitted}
                                                    onChange={() =>
                                                        setSelected((prev) => ({ ...prev, [q.id]: idx }))
                                                    }
                                                />
                                                <span>{c}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </li>
                        ))}
                    </ol>
                </>
            )}
        </main>
    );
};

export default CbtPage;
