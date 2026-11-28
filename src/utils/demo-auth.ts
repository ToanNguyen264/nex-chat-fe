import api from "../api/axios";
import { queryClient } from "../lib/query-client";

export const DEMO_ACCOUNT = {
    email: import.meta.env.VITE_DEMO_EMAIL,
    password: import.meta.env.VITE_DEMO_PASSWORD,
};

export async function loginWithDemoAccount(): Promise<string> {
    const response = await api.post("/auth/login", {
        email: DEMO_ACCOUNT.email,
        password: DEMO_ACCOUNT.password,
    });

    const accessToken: string = response.data.accessToken;
    queryClient.clear();
    localStorage.setItem("accessToken", accessToken);

    return accessToken;
}
