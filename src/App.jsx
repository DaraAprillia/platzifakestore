import { useState, useEffect } from "react";
import BannerComponent from "./components/BannerComponent";
import NavbarComponent from "./components/NavbarComponent";
import CardListComponent from "./components/CardListComponent";
import { FcApproval } from "react-icons/fc";
import { Button } from "flowbite-react";
import { Link } from "react-router-dom";
import { Spinner } from "flowbite-react";
import { useLocation } from "react-router-dom";

export default function App() {
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [profile, setProfile] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  const [showModal, setShowModal] = useState(location.state?.success || false);

  async function getDataCategory() {
    const url = "https://api.escuelajs.co/api/v1/categories";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setCategoryProducts(result.slice(0, 4));
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function getDataProduct() {
    const url = "https://api.escuelajs.co/api/v1/products";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setProducts(result.slice(0, 4));
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function getDataProfile() {
    const url = "https://api.escuelajs.co/api/v1/users/1";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setProfile(result);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getDataCategory();
    getDataProduct();
    getDataProfile();
  }, []);

  if (loading) {
    return (
      <div className="block mx-auto mt-50 w-100 text-center">
        <Spinner /> Sedang memuat data...
      </div>
    );
  }

  return (
    <div className="px-15">

      <BannerComponent />

      <CardListComponent data={categoryProducts} type={"category"} />

      <CardListComponent data={products} type={"product"}>
        <div className="flex justify-between my-10">
          <h1 className="font-bold text-2xl">Daftar Produk Populer</h1>

          <Link to="/products">
            <Button className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-gradient-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800">
              Selengkapnya
            </Button>
          </Link>
        </div>
      </CardListComponent>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded-lg text-center w-80 relative">

            <button
              className="absolute top-2 left-3 text-lg"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <FcApproval className="text-green-500 text-5xl mx-auto mb-3" />

            <p>Pembelian Produk telah Dilakukan!</p>

          </div>
        </div>
      )}
    </div>
  );
}