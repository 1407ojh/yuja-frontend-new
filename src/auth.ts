// src/auth.ts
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
            if (data.message) errorMessage = data.message;
        } catch {
            // ignore
        }

        throw new Error(errorMessage);
    }

    const text = await res.text();
    if (!text) return undefined as T;
    return JSON.parse(text) as T;
}

export async function sendEmailCode(email: string): Promise<void> {
    await request<void>("/api/auth/email/send-code", { email });
}

export type VerifyEmailResponse = {
    tokenId: number;
};

export async function verifyEmailCode(
    email: string,
    code: string
): Promise<VerifyEmailResponse> {
    return await request<VerifyEmailResponse>("/api/auth/email/verify", { email, code });
}

export type SignupResponse = {
    id: number;
    email: string;
    name: string;
};

export async function signup(
    name: string,
    email: string,
    password: string,
    agreedTerms: boolean,
    agreedPrivacy: boolean
): Promise<SignupResponse> {
    return await request<SignupResponse>("/api/auth/signup", {
        name,
        email,
        password,
        agreedTerms,
        agreedPrivacy,
    });
}

export type LoginResponse = {
    id: number;
    email: string;
    name: string;
};

export async function login(email: string, password: string): Promise<LoginResponse> {
    return await request<LoginResponse>("/api/auth/login", { email, password });
}
