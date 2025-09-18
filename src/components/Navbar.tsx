import { useState } from "react";
import logo from "../assets/logo.png"; // pastikan path sesuai struktur project kamu

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="flex justify-between items-center px-4 md:px-8 py-4">
                {/* Logo */}
                <a href="#home">
                    <img
                        src={logo}
                        alt="DecorLanding Logo"
                        className="h-16 w-16 object-contain"
                    />
                </a>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-6 text-gray-700">
                    <li><a href="#home" className="hover:text-pink-600">Home</a></li>
                    <li><a href="#paket" className="hover:text-pink-600">Paket</a></li>
                    <li><a href="#custom" className="hover:text-pink-600">Custom</a></li>
                    <li><a href="#contact" className="hover:text-pink-600">Contact</a></li>
                </ul>

                {/* Mobile button */}
                <button
                    className="md:hidden text-2xl text-gray-700"
                    onClick={() => setOpen(!open)}
                >
                    {open ? "✖" : "☰"}
                </button>
            </div>

            {/* Mobile dropdown */}
            {open && (
                <div className="md:hidden bg-white shadow-lg px-4 py-2">
                    <a href="#home" className="block py-2 hover:text-pink-600">Home</a>
                    <a href="#paket" className="block py-2 hover:text-pink-600">Paket</a>
                    <a href="#custom" className="block py-2 hover:text-pink-600">Custom</a>
                    <a href="#contact" className="block py-2 hover:text-pink-600">Contact</a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
