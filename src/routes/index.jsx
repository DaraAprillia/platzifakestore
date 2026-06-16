import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Products from "../pages/Products";
import Template from "../Template";
import Profile from "../pages/Profile";
import ProductCategory from "../pages/ProductCategory";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import { auth } from "../middleware/auth";
import { guest } from "../middleware/guest";

// membuat variable penampung route, pake export untuk digunakan di file lain
// mendaftarkan rounting
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        // mengisi outlet di template
        
        children: [
            {
                path: "/", //url path
                element: <App /> //tampilan
            },
            {
                path: "/products",
                element: <Products />
            },
            {
                path: "/profile",
                element: <Profile />
            },
            {
                // path dinamis ditandai dengan titik dua (:)
                path: "/categories/:categoryId",
                element: <ProductCategory/>
            },
            {
                path: "/login",
                // sblm ke halaman login, cek middleware guest
                loader: guest,
                element: <Login />
            },
        ]
    },
    // kelompok path yg harus diakses setelah login
    {
        path: "/",
        element: <Template />,
        // panggil middleware sebelum akses ke halaman 
        loader: auth,
        children: [
            {
                path: "/cart",
                element: <Cart />
            },
            {
                path: "/checkout",
                element: <Checkout />
            }
        ]
    }
]);
