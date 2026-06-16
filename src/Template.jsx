import { Outlet } from "react-router-dom";
import NavbarComponent from "./components/NavbarComponent";
import AuthProvider from "./contexts/AuthContext";
import CartProvider from "./contexts/CartContext";

export default function Template() {
    return (
        <>
        {/* menentukan file mana aja yg boleh pake data dari context AuthContext */}
        <AuthProvider>
            <CartProvider>
            <NavbarComponent />
            {/* sama kaya @yield dilaravel, menyediakan wadah konten dinamis yg akan berubah2 tiap halaman */}
            <Outlet />
            </CartProvider>
        </AuthProvider>
        </>
    )
}