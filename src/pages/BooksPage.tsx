// src/pages/BooksPage.tsx
import React, { useEffect, useMemo, useState } from "react";

type Book = {
    id: number;
    name: string;
    author?: string;
    publisher?: string;
    price?: number;
    imgUrl?: string;
    buyUrl?: string;
};

const API_BASE = "http://localhost:8080/api/main";

const BooksPage: React.FC = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // 간단 필터(클라에서만)
    const [query, setQuery] = useState("");

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setError("");
                setLoading(true);
                const res = await fetch(`${API_BASE}/books`);
                if (!res.ok) throw new Error();
                const data: Book[] = await res.json();
                setBooks(data);
            } catch {
                setError("문제집 추천을 불러오기 실패");
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return books;
        return books.filter((b) => (b.name || "").toLowerCase().includes(q));
    }, [books, query]);

    const formatPrice = (p?: number) =>
        typeof p === "number" ? `${p.toLocaleString("ko-KR")}원` : "-";

    const handleBuy = (book: Book) => {
        if (!book.buyUrl) {
            alert("구매 링크가 없습니다.");
            return;
        }
        const win = window.open(book.buyUrl, "_blank");
        if (!win) alert("구매 사이트를 열 수 없습니다.");
    };

    return (
        <main className="content">
            <h1 className="hero-title" style={{ marginTop: 0 }}>
                문제집 추천
            </h1>

            <div style={{ margin: "12px 0 18px" }}>
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="책 이름으로 검색"
                    style={{ padding: 10, width: "min(520px, 95%)" }}
                />
            </div>

            {loading && <p>불러오는 중...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && (
                <ul>
                    {filtered.map((b) => (
                        <li key={b.id} style={{ marginBottom: 14 }}>
                            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                                {b.imgUrl ? (
                                    <img
                                        src={b.imgUrl}
                                        alt={b.name}
                                        style={{ width: 80, height: 80, objectFit: "cover" }}
                                    />
                                ) : (
                                    <div
                                        style={{
                                            width: 80,
                                            height: 80,
                                            background: "#eee",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        No Image
                                    </div>
                                )}

                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 18, fontWeight: 700 }}>{b.name}</div>
                                    <div style={{ color: "#555" }}>
                                        저자: {b.author ?? "-"} / 출판사: {b.publisher ?? "-"} / 가격:{" "}
                                        {formatPrice(b.price)}
                                    </div>
                                </div>

                                <button onClick={() => handleBuy(b)}>구매</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
};

export default BooksPage;
