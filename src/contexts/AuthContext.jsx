import { createContext } from "react";
import { useEffect, useState } from "react";


// tidak ada html jadi tanpa default
export const AuthContext = createContext();
// ada tag jadi pake default
export default function AuthProvider({ children }) {
    const [isLogin, setIsLogin] = useState(localStorage.getItem("access_token"));

    function checkLogin() {
        if (localStorage.getItem("access_token")) {
            setIsLogin(localStorage.getItem("access_token"));
        }
    }

    function logout() {
        // hapus token di localstorage
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        // kosongkan data agar btn logout hilang
        setIsLogin(null);
    }

    // daftarkan data atau function yang akan digunakan di file lain
    return (
        // value : nama nama data/func yg akan dibuat global/di bolehkan untuk di akses di file lain
        <AuthContext.Provider value={{isLogin, checkLogin, logout}}>
            {children}
        </AuthContext.Provider>
    )
}