import { api } from "./api";

interface LoginPayload {
    email: string;
    password: string;
}

export const authService = {
    async login(data: LoginPayload) {
        const response = await api.post("/api/auth/login", data);

        return response.data;
    }
}