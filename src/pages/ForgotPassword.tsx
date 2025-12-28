// src/pages/ForgotPassword.tsx
import React, { useState } from "react";

const ForgotPassword: React.FC = () => {
    const [email, setEmail] = useState<string>("");
    const [code, setCode] = useState<string>("");
    const [newPassword, setNewPassword] = useState<string>("");

    // 1) 이메일로 코드 보내기
    const handleSendCode = async () => {
        if (!email.trim()) {
            alert("이메일을 입력해 주세요.");
            return;
        }

        try {
            const res = await fetch("http://localhost:8080/api/auth/password/reset-request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!res.ok) {
                // 응답을 JSON 으로 가정: { code: "...", message: "..." }
                let msg = "코드 전송에 실패했습니다.";
                try {
                    const data = await res.json();
                    if (data && data.message) {
                        msg = data.message;
                    }
                } catch (e) {
                    // JSON 아니면 무시
                }
                throw new Error(msg);
            }

            alert("비밀번호 재설정 코드가 이메일로 전송되었습니다.");
        } catch (e: any) {
            alert(e.message || "코드 전송 중 오류가 발생했습니다.");
        }
    };

    // 2) 코드 + 새 비밀번호로 변경
    const handleResetPassword = async () => {
        if (!email.trim() || !code.trim() || !newPassword.trim()) {
            alert("이메일, 코드, 새 비밀번호를 모두 입력해 주세요.");
            return;
        }

        try {
            const res = await fetch("http://localhost:8080/api/auth/password/reset", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, code, newPassword }),
            });

            if (!res.ok) {
                let msg = "비밀번호 변경에 실패했습니다.";
                try {
                    const data = await res.json();
                    if (data && data.message) {
                        msg = data.message;
                    }
                } catch (e) {
                    // JSON 아니면 무시
                }
                throw new Error(msg);
            }

            alert("비밀번호가 변경되었습니다. 새 비밀번호로 로그인해 주세요.");
        } catch (e: any) {
            alert(e.message || "비밀번호 변경 중 오류가 발생했습니다.");
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: "40px auto" }}>
            <h2>비밀번호 재설정</h2>

            <div style={{ marginBottom: 12 }}>
                <input
                    type="email"
                    placeholder="가입한 이메일"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", padding: 8 }}
                />
                <button
                    onClick={handleSendCode}
                    style={{ marginTop: 8, width: "100%", padding: 8 }}
                >
                    코드 보내기
                </button>
            </div>

            <div style={{ marginTop: 16 }}>
                <input
                    type="text"
                    placeholder="메일로 받은 코드 6자리"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    style={{ width: "100%", padding: 8, marginBottom: 8 }}
                />
                <input
                    type="password"
                    placeholder="새 비밀번호"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    style={{ width: "100%", padding: 8, marginBottom: 8 }}
                />
                <button
                    onClick={handleResetPassword}
                    style={{ width: "100%", padding: 8 }}
                >
                    비밀번호 변경
                </button>
            </div>
        </div>
    );
};

export default ForgotPassword;
