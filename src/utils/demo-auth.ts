import api from "../api/axios";
import { queryClient } from "../lib/query-client";

export const DEMO_ACCOUNT_1 = {
    email: "admin@example.com",
    password: "Admin@123",
};

export const DEMO_ACCOUNT_2 = {
    email: "admin1@example.com",
    password: "Admin@123",
};

export async function loginDemo(email: string, password: string) {
    const response = await api.post("/auth/login", { email, password });
    const accessToken = response.data.accessToken;

    queryClient.clear();
    localStorage.setItem("accessToken", accessToken);
}
