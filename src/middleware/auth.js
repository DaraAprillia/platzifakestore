import { redirect } from "react-router-dom";

export function auth() {
    const token = localStorage.getItem("access_token");

    // jika tidak ada token di browser ini, kembalikan ke login
    if (!token) {
        // perpindahan halaman:
        // 1. navigate : di event (onClick, dsb)
        // 2. redirect : di funct biasa
        return redirect("/login");
    }

    // jika ada token di browser ini, boleh masuk ke halaman yang diminta
    return null;
}