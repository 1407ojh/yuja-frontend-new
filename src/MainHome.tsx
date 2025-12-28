// src/MainHome.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./mainpageStyle.css";
import profileImage from "./assets/unknown.jpg";

const MainHome: React.FC = () => {
    const navigate = useNavigate();

    const storedName = localStorage.getItem("userName") || "사용자";

    return (
        <main className="content">
            <section className="hero">
                <div className="hero-left">
                    <h1 className="hero-title">반가워요, 새로운 도전 응원할게요.</h1>
                    <p className="hero-sub">자격증 관련 기능들을 확인하고 시작해 보세요!</p>

                    <div className="main-row">
                        <div className="menu-grid" aria-label="기능 메뉴">
                            <div className="menu-card" onClick={() => navigate("/main/info")}>
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        👤
                                    </div>
                                    <span>자격증 페이지</span>
                                </div>
                                <svg className="chev" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path
                                        d="M9 6l6 6-6 6"
                                        stroke="#111"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <div className="menu-card" onClick={() => navigate("/main/book")}>
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        📖
                                    </div>
                                    <span>문제집 추천</span>
                                </div>
                                <svg className="chev" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path
                                        d="M9 6l6 6-6 6"
                                        stroke="#111"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>

                            <div className="menu-card" onClick={() => navigate("/main/board")}>
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        ⭐
                                    </div>
                                    <span>자유게시판</span>
                                </div>
                                <svg className="chev" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
                                onClick={() => navigate("/main/cbt")}
                            >
                                <div className="menu-left">
                                    <div className="menu-ic" aria-hidden="true">
                                        💭
                                    </div>
                                    <span>CBT</span>
                                </div>
                                <svg className="chev" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

                        <aside className="profile" aria-label="학생 정보">
                            <div className="panda-box">
                                <img
                                    className="image"
                                    src={profileImage}
                                    style={{ height: "80%", width: "80%" }}
                                    alt="프로필"
                                />
                            </div>

                            <div>
                                <div className="profile-name">{storedName}</div>
                                {/* 학년 / 반 / 번호 문구 제거 */}
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default MainHome;
