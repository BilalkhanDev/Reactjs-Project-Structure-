import { useEffect, useState, useCallback } from "react";
import request from "../request/api";
import authService from "../auth/service/auth.service";
const { api } = request;

const STORAGE_KEY = "auth:user";

export default function useAuthMe(options = { auto: true }) {

    const [user, setUser] = useState(() => {
        const cached = localStorage.getItem(STORAGE_KEY);
        return cached ? JSON.parse(cached) : null;
    });
    
    const [loading, setLoading] = useState(Boolean(options.auto));
    const [error, setError] = useState(null);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
        const res = await authService.me(); 
        const data = res?.data ?? res; 
        setUser(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return data;
        } catch (err) {
        console.error("Failed to fetch /auth/me:", err);
        setError(err);
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
        return null;
        } finally {
        setLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem(STORAGE_KEY);
    }, []);

    useEffect(() => {
        if (!options.auto) return;
        const token = localStorage.getItem("token");
        if (token) {
        refresh();
        } else {
        setLoading(false);
        }
    }, [options.auto, refresh]);

    return { user, loading, error, refresh, logout };
}