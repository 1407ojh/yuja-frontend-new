// src/MainLayout.tsx
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "./mainpageStyle.css";

type MainLayoutProps = {
    onLogout: () => void;
};

const MainLayout: React.FC<MainLayoutProps> = ({ onLogout }) => {
    const navigate = useNavigate();

    return (
        <div className="wrap">
            <div className="shell">
                {/* 공통 상단 바 */}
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
                            onClick={() => navigate("/main")}
                        >
                            <span style={{ fontSize: 20 }}>메인</span>
                        </button>

                        <button className="linklike" type="button" onClick={onLogout}>
                            <span style={{ fontSize: 20 }}>로그아웃</span>
                        </button>
                    </div>
                </header>

                {/* 여기부터 페이지별 내용이 바뀜 */}
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;
