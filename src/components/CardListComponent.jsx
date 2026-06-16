import { useState } from "react";
import CardCategoryComponent from "./CardCategoryComponent"
import CardProductComponent from "./CardProductComponent"
import ModalCart from "./ModalCart";

export default function CardListComponent({ data, type, children }) {
    const [openModal, setOpenModal] = useState(false);
    const [product, setProduct] = useState({});

    function handleClose() {
        setOpenModal(false);
    }

    function handleOpen(item) {
        // menyimpan item dari cardproduct ke state biar bisa dikirim ke props component modal
        setProduct(item);
        setOpenModal(true);
    }
    // pembungkus card sejajar 4 kesamping
    return (
        <div className="block mx-auto w-4xl">
            {children}
            <div className="grid grid-cols-4 gap-4 my-15">
                {/* dari App dikirim data useState([]), ke CardCategory kirim 1 1 yg diloop (item) */}
                {
                    data.map((item,index) => type == "category" ? (
                        <CardCategoryComponent item={item} key={index} />
                    ) : (
                        <CardProductComponent item={item} key={index} handleOpen={handleOpen} />
                    ))
                }
            </div>
            <ModalCart openModal={openModal} handleClose={handleClose} item={product} />
        </div>
    )
}