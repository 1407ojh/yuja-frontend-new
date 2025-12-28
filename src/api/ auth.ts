// src/api/auth.ts

const BASE_URL = "http://localhost:8080";

type ErrorResponse = {
    code: string;
    message: string;
};

async function request<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        let errorMessage = "알 수 없는 오류가 발생했습니다.";

        try {
            const data = (await res.json()) as ErrorResponse;
            if (data.message) {
                errorMessage = data.message;
            }
        } catch {
            // JSON 파싱 실패 시 기본 메시지 유지
        }

        throw new Error(errorMessage);
    }

    return (await res.json()) as T;
}

export async function sendEmailCode(email: string): Promise<void> {
    await request<void>("/api/auth/email/send-code", { email });
}

export type SignupResponse = {
    id: number;
    email: string;
};

export async function signup(
    email: string,
    password: string,
    agreedTerms: boolean,
    agreedPrivacy: boolean
): Promise<SignupResponse> {
    return await request<SignupResponse>("/api/auth/signup", {
        email,
        password,
        agreedTerms,
        agreedPrivacy,
    });
}

export type LoginResponse = {
    id: number;
    email: string;
};

export async function login(
    email: string,
    password: string
): Promise<LoginResponse> {
    return await request<LoginResponse>("/api/auth/login", {
        email,
        password,
    });
}
