import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import imgLogo from "../assets/logo.png";
import { FcPaid } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Badge } from "flowbite-react";
import { CartContext } from "../contexts/CartContext";

export default function NavbarComponent() {
  // menggunakan context : const {namadaricontext} = useContext(file)
  const {isLogin, logout} = useContext(AuthContext);
  const {cart} = useContext(CartContext);

  const navigate = useNavigate();
  // di context gabisa pake navigate jadi buat disini
  function handleLogout() {
    // panggil yang dari context
    logout();
    // pindahkan halaman
    navigate("/login");
  }
  return (
    <Navbar fluid rounded>
      <NavbarBrand href="/">
        <img src={imgLogo} className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Platzi Fake Store</span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Link to="/cart" className="relative">
          <Badge color="failure" className="rounded-full absolute top-0 left-0">{cart.length}</Badge>
          <FcPaid className="text-4xl me-3 mt-1" />
        </Link>
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" rounded />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">Bonnie Green</span>
            <span className="block truncate text-sm font-medium">name@flowbite.com</span>
          </DropdownHeader>
          <Link to={"/profile"}>
            <DropdownItem>Profile</DropdownItem>
          </Link>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
        {
          isLogin && (
            <Button color="red" className="ms-2"onClick={handleLogout}>Logout</Button>
          )
        }
      </div>
    </Navbar>
  );
}
