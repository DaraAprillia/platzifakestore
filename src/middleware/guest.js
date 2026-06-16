import { redirect } from "react-router-dom";

export function guest() {
    const token = localStorage.getItem("access_token");

    // kalu udah ada token, gabisa akses
    if (token) {
       
        return redirect("/cart");
    }

    return null;
}