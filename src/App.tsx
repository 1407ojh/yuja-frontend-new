// src/App.tsx
import React, { useState, useEffect } from "react";
import "./App.css";

import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import MainLayout from "./MainLayout";
import MainHome from "./MainHome";
import InfoPage from "./pages/InfoPage";
import BooksPage from "./pages/BooksPage";
import CbtPage from "./pages/CbtPage";
import BoardPage from "./pages/BoardPage";

import smallPanda from "./assets/content.jpg";
import bigPanda from "./assets/dddd.jpg";

import { login, signup, sendEmailCode, verifyEmailCode } from "./auth";
import ForgotPassword from "./pages/ForgotPassword";

const TERMS_TEXT = `... 네가 쓰던 이용약관 텍스트 그대로 ...`;
const PRIVACY_TEXT = `... 네가 쓰던 개인정보 처리방침 텍스트 그대로 ...`;

function App() {
    const navigate = useNavigate();
    const [mode, setMode] = useState<"login" | "signup">("login");

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    const [signupName, setSignupName] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [emailCode, setEmailCode] = useState("");
    const [emailCodeSent, setEmailCodeSent] = useState(false);
    const [emailVerified, setEmailVerified] = useState(false);
    const [tokenId, setTokenId] = useState<number | null>(null);

    const [signupPassword, setSignupPassword] = useState("");
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [agreePrivacy, setAgreePrivacy] = useState(false);

    const [showTerms, setShowTerms] = useState(false);
    const [showPrivacy, setShowPrivacy] = useState(false);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("isLoggedIn");
        if (stored === "true") setIsLoggedIn(true);
    }, []);

    const storedLogin = localStorage.getItem("isLoggedIn") === "true";
    const isAuthed = isLoggedIn || storedLogin;

    const showError = (err: unknown) => {
        if (err instanceof Error) {
            alert(
                err.message === "Failed to fetch"
                    ? "서버에 연결할 수 없습니다. 백엔드(8080) 실행/CORS를 확인해주세요."
                    : err.message
            );
        } else {
            alert("알 수 없는 오류가 발생했습니다.");
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const user = await login(loginEmail, loginPassword);
            setIsLoggedIn(true);
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userName", user.name); // ← 이름 저장
            navigate("/main");
        } catch (err) {
            showError(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("userName");

        setLoginEmail("");
        setLoginPassword("");

        setSignupName("");
        setSignupEmail("");
        setSignupPassword("");
        setEmailCode("");
        setEmailCodeSent(false);
        setEmailVerified(false);
        setTokenId(null);
        setAgreeTerms(false);
        setAgreePrivacy(false);

        navigate("/");
    };

    const handleSendCode = async () => {
        if (!signupEmail.trim()) {
            alert("이메일을 입력해주세요.");
            return;
        }

        setLoading(true);
        try {
            await sendEmailCode(signupEmail.trim());
            setEmailCodeSent(true);
            setEmailVerified(false);
            setTokenId(null);
            alert("인증 코드가 이메일로 전송되었습니다.");
        } catch (err) {
            showError(err);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyCode = async () => {
        if (!signupEmail.trim()) {
            alert("이메일을 입력해주세요.");
            return;
        }
        if (!emailCode.trim()) {
            alert("인증 코드를 입력해주세요.");
            return;
        }

        setLoading(true);
        try {
            const res = await verifyEmailCode(signupEmail.trim(), emailCode.trim());
            setEmailVerified(true);
            setTokenId(res.tokenId);
            alert("이메일 인증이 완료되었습니다.");
        } catch (err) {
            showError(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!emailVerified || tokenId === null) {
            alert("이메일 인증을 완료해야 회원가입할 수 있습니다.");
            return;
        }
        if (!agreeTerms || !agreePrivacy) {
            alert("약관 및 개인정보 처리방침에 동의해야 회원가입할 수 있습니다.");
            return;
        }
        if (!signupName.trim()) {
            alert("이름을 입력해주세요.");
            return;
        }

        setLoading(true);
        try {
            const user = await signup(
                signupName.trim(),
                signupEmail.trim(),
                signupPassword,
                agreeTerms,
                agreePrivacy
            );
            alert(`회원가입 완료! ${user.name}님, 이메일: ${user.email}`);

            setMode("login");
            setLoginEmail(signupEmail.trim());
            setLoginPassword("");
        } catch (err) {
            showError(err);
        } finally {
            setLoading(false);
        }
    };

    const canSignup =
        signupName.trim() !== "" &&
        signupEmail.trim() !== "" &&
        signupPassword.trim() !== "" &&
        agreeTerms &&
        agreePrivacy &&
        emailVerified;

    const AuthScreen = (
        <div className="page">
            <div className="hero">
                <div className="heroInner">
                    <div className="brand">
                        <img className="brandIcon" src={smallPanda} alt="로고" />
                        <div className="brandText">유자</div>
                    </div>

                    <div className="heroGrid">
                        <div className="heroText">
                            <div className="headline">
                                반갑습니다.
                                <br />
                                <span style={{ whiteSpace: "nowrap" }}>
                                    유자에 오신 것을 환영합니다.
                                </span>
                            </div>
                            <div className="sub">
                                회원가입 또는 로그인 이후에 이용해 주시길 바랍니다.
                            </div>
                        </div>

                        <div className="heroArt">
                            <img className="bigPanda" src={bigPanda} alt="판다" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="card">
                    <div className="tabs">
                        <button
                            type="button"
                            className={`tab ${mode === "login" ? "active" : ""}`}
                            onClick={() => setMode("login")}
                        >
                            로그인
                        </button>
                        <button
                            type="button"
                            className={`tab ${mode === "signup" ? "active" : ""}`}
                            onClick={() => setMode("signup")}
                        >
                            회원가입
                        </button>
                    </div>

                    {mode === "login" ? (
                        <form onSubmit={handleLogin} className="form">
                            <div className="field">
                                <label className="label">이메일</label>
                                <input
                                    className="input"
                                    type="email"
                                    value={loginEmail}
                                    onChange={(e) => setLoginEmail(e.target.value)}
                                />
                            </div>

                            <div className="field">
                                <label className="label">비밀번호</label>
                                <input
                                    className="input"
                                    type="password"
                                    value={loginPassword}
                                    onChange={(e) => setLoginPassword(e.target.value)}
                                />
                            </div>

                            <button className="primaryBtn" type="submit" disabled={loading}>
                                {loading ? "로그인 중..." : "로그인"}
                            </button>

                            <button
                                type="button"
                                className="linkBtn"
                                onClick={() => navigate("/forgot-password")}
                                style={{ marginTop: 8 }}
                            >
                                비밀번호를 잊으셨나요?
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleSignup} className="form">
                            <div className="field">
                                <label className="label">이름</label>
                                <input
                                    className="input"
                                    value={signupName}
                                    onChange={(e) => setSignupName(e.target.value)}
                                    placeholder="이름을 입력하세요"
                                />
                            </div>

                            <div className="field">
                                <label className="label">이메일</label>
                                <div className="inlineRow">
                                    <input
                                        className="input"
                                        type="email"
                                        value={signupEmail}
                                        disabled={emailVerified}
                                        onChange={(e) => {
                                            setSignupEmail(e.target.value);
                                            setEmailVerified(false);
                                            setTokenId(null);
                                            setEmailCodeSent(false);
                                            setEmailCode("");
                                        }}
                                    />
                                    <button
                                        type="button"
                                        className="subBtn"
                                        disabled={loading || emailVerified}
                                        onClick={handleSendCode}
                                    >
                                        {emailCodeSent ? "재전송" : "코드 전송"}
                                    </button>
                                </div>
                            </div>

                            <div className="field">
                                <label className="label">인증 코드</label>
                                <div className="inlineRow">
                                    <input
                                        className="input"
                                        value={emailCode}
                                        disabled={!emailCodeSent || emailVerified}
                                        onChange={(e) => setEmailCode(e.target.value)}
                                        placeholder={
                                            emailCodeSent
                                                ? "이메일로 받은 코드 입력"
                                                : "코드를 먼저 전송하세요"
                                        }
                                    />
                                    <button
                                        type="button"
                                        className="subBtn"
                                        disabled={loading || !emailCodeSent || emailVerified}
                                        onClick={handleVerifyCode}
                                    >
                                        확인
                                    </button>
                                </div>

                                {emailVerified && <div className="hintOk">이메일 인증 완료</div>}
                            </div>

                            <div className="field">
                                <label className="label">비밀번호</label>
                                <input
                                    className="input"
                                    type="password"
                                    value={signupPassword}
                                    onChange={(e) => setSignupPassword(e.target.value)}
                                />
                            </div>

                            <div className="checkRow">
                                <label className="checkLabel">
                                    <input
                                        type="checkbox"
                                        checked={agreeTerms}
                                        onChange={(e) => setAgreeTerms(e.target.checked)}
                                    />
                                    이용 약관에 동의합니다.
                                </label>
                                <button
                                    type="button"
                                    className="linkBtn"
                                    onClick={() => setShowTerms(true)}
                                >
                                    보기
                                </button>
                            </div>

                            <div className="checkRow">
                                <label className="checkLabel">
                                    <input
                                        type="checkbox"
                                        checked={agreePrivacy}
                                        onChange={(e) => setAgreePrivacy(e.target.checked)}
                                    />
                                    개인정보 처리방침에 동의합니다.
                                </label>
                                <button
                                    type="button"
                                    className="linkBtn"
                                    onClick={() => setShowPrivacy(true)}
                                >
                                    보기
                                </button>
                            </div>

                            <button
                                className="primaryBtn"
                                type="submit"
                                disabled={loading || !canSignup}
                            >
                                {loading ? "회원가입 중..." : "회원가입"}
                            </button>

                            <dialog
                                open={showTerms}
                                onClose={() => setShowTerms(false)}
                                className="dialog"
                            >
                                <h3>이용 약관</h3>
                                <div className="dialogBody">{TERMS_TEXT}</div>
                                <div className="dialogActions">
                                    <button
                                        type="button"
                                        className="primaryBtn small"
                                        onClick={() => setShowTerms(false)}
                                    >
                                        닫기
                                    </button>
                                </div>
                            </dialog>

                            <dialog
                                open={showPrivacy}
                                onClose={() => setShowPrivacy(false)}
                                className="dialog"
                            >
                                <h3>개인정보 처리방침</h3>
                                <div className="dialogBody">{PRIVACY_TEXT}</div>
                                <div className="dialogActions">
                                    <button
                                        type="button"
                                        className="primaryBtn small"
                                        onClick={() => setShowPrivacy(false)}
                                    >
                                        닫기
                                    </button>
                                </div>
                            </dialog>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <Routes>
            <Route
                path="/"
                element={isAuthed ? <Navigate to="/main" replace /> : AuthScreen}
            />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route
                path="/main"
                element={
                    isAuthed ? (
                        <MainLayout onLogout={handleLogout} />
                    ) : (
                        <Navigate to="/" replace />
                    )
                }
            >
                <Route index element={<MainHome />} />
                <Route path="info" element={<InfoPage />} />
                <Route path="book" element={<BooksPage />} />
                <Route path="cbt" element={<CbtPage />} />
                <Route path="board" element={<BoardPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;
