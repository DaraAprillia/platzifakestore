import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [openModal, setOpenModal] = useState(false); // ditambahkan untuk modal success

    function updateCart(product, qty) {
        // cek apakah produk yang akan ditambahkan sudah ada di data cart atau belum
        let checkProduct = cart.find((item) => item.id == product.id);
        // jika pruduct sudah ada di cart, update qty +1
        if (checkProduct) {
            setCart((prev) => {
                return prev.map((item) => {
                    if (item.id == product.id) {
                        return { ...item, qty: item.qty + 1 } // keluarkan nilai produk yang sudah ada, update qty nya
                    } else { //jika yg lagi diakses loop bukan product yg dimaksud, nilai sblmnya tidak diubah
                        return item;
                    }
                });
            })
    } else {
            // jika produk yg akan ditambahkan blm ada di keranjang, tambah produk baru
            let newProduct = {
                id: product.id,
                title: product.title,
                images: product.images,
                price: product.price,
                qty: qty //qty ambil dari parameter func
            }
            setCart([...cart, newProduct]); //keluarkan nilai array sblmnya [...], tambahkan product baru
        }
    }

    function addQty(productId) {
        // update data cart di state sesuai id yg mau di update
        setCart((prev) => {
            return prev.map((item) => {
                if (item.id == productId) {
                    return {...item, qty: item.qty + 1}
                } else {
                    // jika yg lagi di looping bukan id product yg dimaksud, jgn ubah qty nya 
                    return item;
                }
            });
        })
    }

    function minQty(productId) {
        setCart((prev) => {
            return prev.map((item) => {
                // cek jika yg lagi di looping, id yg mau diupdate dan qty saat ini lebih dari 1, jika qty saat ini sudah 2 jangan di kurangi qty nya
                if (item.id == productId && item.qty > 1) {
                    return {...item, qty : item.qty - 1}
                } else { return item }
            })
        })
    }

    function deleteProduct(productId) {
        // filter : cari product, != yg id mya bukan yg mau di hapus
        setCart((prev) => prev.filter((item) => item.id != productId));
    }

    function deleteAll() {
        // kosongkan cart
        setCart([]);
    }

    // function Checkout() {

    // }

    return (
        <CartContext.Provider value={{
            cart,
            updateCart,
            addQty,
            minQty,
            deleteProduct,
            deleteAll,
            openModal,
            setOpenModal
        }}>
            {children}
        </CartContext.Provider>
    )
}