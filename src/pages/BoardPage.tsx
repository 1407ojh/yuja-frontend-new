// src/pages/BoardPage.tsx
import React, { useEffect, useState } from "react";

type Post = {
    id: number;
    title: string;
    content: string;
    author?: string;
    createdAt?: string; // "2025-12-23T12:34:56"
};

const API_BASE = "http://localhost:8080/api/main";

const BoardPage: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // 작성 폼
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const fetchPosts = async () => {
        try {
            setError("");
            setLoading(true);
            const res = await fetch(`${API_BASE}/board`);
            if (!res.ok) throw new Error();
            const data: Post[] = await res.json();
            setPosts(data);
        } catch {
            setError("게시글을 불러오기 실패");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleCreate = async () => {
        if (!title.trim() || !content.trim()) {
            alert("제목/내용을 입력해 주세요.");
            return;
        }

        try {
            setError("");
            const res = await fetch(`${API_BASE}/board`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, content }),
            });
            if (!res.ok) throw new Error();

            setTitle("");
            setContent("");
            await fetchPosts();
        } catch {
            setError("게시글 작성 실패");
        }
    };

    const handleDelete = async (id: number) => {
        const ok = window.confirm("삭제할까요?");
        if (!ok) return;

        try {
            setError("");
            const res = await fetch(`${API_BASE}/board/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error();
            await fetchPosts();
        } catch {
            setError("삭제 실패");
        }
    };

    return (
        <main className="content">
            <h1 className="hero-title" style={{ marginTop: 0 }}>
                자유게시판
            </h1>

            <section style={{ padding: "12px 0 18px" }}>
                <h2 style={{ margin: "0 0 10px" }}>글쓰기</h2>

                <div style={{ display: "grid", gap: 8, maxWidth: 720 }}>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="제목"
                        style={{ padding: 10 }}
                    />
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="내용"
                        rows={4}
                        style={{ padding: 10 }}
                    />
                    <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={handleCreate}>등록</button>
                        <button onClick={fetchPosts} type="button">
                            새로고침
                        </button>
                    </div>
                </div>

                {error && <p style={{ marginTop: 10 }}>{error}</p>}
            </section>

            <section style={{ padding: "8px 0 24px" }}>
                <h2 style={{ margin: "0 0 10px" }}>게시글 목록</h2>

                {loading && <p>불러오는 중...</p>}
                {!loading && posts.length === 0 && <p>게시글이 없습니다.</p>}

                <ul style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: 900 }}>
                    {posts.map((p) => (
                        <li
                            key={p.id}
                            style={{
                                border: "1px solid #e5e5e5",
                                borderRadius: 12,
                                padding: 14,
                                marginBottom: 10,
                            }}
                        >
                            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                <div style={{ fontSize: 18, fontWeight: 800, flex: 1 }}>
                                    {p.title}
                                </div>
                                <button onClick={() => handleDelete(p.id)}>삭제</button>
                            </div>

                            <div style={{ marginTop: 8, whiteSpace: "pre-wrap" }}>
                                {p.content}
                            </div>

                            <div style={{ marginTop: 10, color: "#666", fontSize: 13 }}>
                                작성자: {p.author ?? "-"} / 작성일: {p.createdAt ?? "-"}
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
};

export default BoardPage;
