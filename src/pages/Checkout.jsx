import { Card, Button } from "flowbite-react";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

export default function CheckOut() {
    const { cart, deleteAll } = useContext(CartContext);
    const navigate = useNavigate();

    let totalHarga = 0;

    cart.forEach((item) => {
        totalHarga = totalHarga + (item.price * item.qty);
    });

    const biayaAplikasi = totalHarga * 0.11;
    const totalBayar = totalHarga + biayaAplikasi;

    function handlePayment() {
        deleteAll();
        navigate("/", { state: { success: true } });
    }

    return (
        <Card className="block mx-auto my-20 w-3xl">
            <h2 className="text-xl text-amber-50 font-bold mb-4">Checkout</h2>

            {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-3 border-b">
                    <div className="flex items-center gap-3">
                        <img src={item.images[0]} width="50" />
                        <div>
                            <p className="text-amber-50">{item.title}</p>
                            <p className="text-amber-50">X {item.qty}</p>
                        </div>
                    </div>

                    <p className="text-amber-50">${item.price * item.qty}</p>
                </div>
            ))}
            <div className="mt-6">
                <h3 className="text-amber-50">Detail Pembayaran</h3>

                <div className="flex justify-between text-gray-700">
                    <p className="text-amber-50">Total Harga Produk</p>
                    <p className="text-amber-50">${totalHarga}</p>
                </div>

                <div className="flex justify-between text-gray-700">
                    <p className="text-amber-50">Biaya Aplikasi</p>
                    <p className="text-amber-50">${biayaAplikasi}</p>
                </div>

                <div className="flex justify-between text-gray-700">
                    <p className="text-amber-50">Total Harga Bayar</p>
                    <p className="text-amber-50">${totalBayar}</p>
                </div>
            </div>

            <div className="flex justify-end mt-6">
                <Button color="blue" onClick={handlePayment}>
                    Selesaikan Pembayaran
                </Button>
            </div>
        </Card>
    );
}