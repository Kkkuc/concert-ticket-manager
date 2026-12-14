import axios from "axios";
import { apiClient } from "../api/apiClient.ts";

export interface RegisterPayload {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    password: string;
    confirmPassword: string;
    isCoordinator: boolean;
    organizationName?: string;
    nip?: string;
    bankAccountNumber?: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface CurrentUser {
    userId: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
}

export interface GeneralError {
    key: string;
    params?: Record<string, unknown>;
}

export type RegisterResult =
    | { ok: true }
    | { ok: false; validationErrors: Record<string, string> }
    | { ok: false; generalError: GeneralError };

export type LoginResult =
    | { ok: true }
    | { ok: false; credentialsError: string }
    | { ok: false; generalError: GeneralError };

function mapGeneralError(error: unknown): GeneralError {
    if (axios.isAxiosError(error) && error.response) {
        return {
            key: "auth.errors.serverError",
            params: { status: error.response.status },
        };
    }

    return { key: "auth.errors.networkError" };
}

export async function registerUser(
    payload: RegisterPayload
): Promise<RegisterResult> {
    try {
        await apiClient.post("/auth/register", payload);
        return { ok: true };
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 422) {
            return {
                ok: false,
                validationErrors: error.response.data as Record<string, string>,
            };
        }

        return { ok: false, generalError: mapGeneralError(error) };
    }
}

export async function loginUser(payload: LoginPayload): Promise<LoginResult> {
    try {
        await apiClient.post("/auth/login", payload);
        return { ok: true };
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            return {
                ok: false,
                credentialsError:
                    error.response.data?.error ?? "auth.errors.invalidCredentials",
            };
        }

        return { ok: false, generalError: mapGeneralError(error) };
    }
}

export async function logoutUser(): Promise<void> {
    await apiClient.post("/auth/logout");
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
    try {
        const { data } = await apiClient.get<CurrentUser>("/auth/me");
        return data;
    } catch {
        return null;
    }
}