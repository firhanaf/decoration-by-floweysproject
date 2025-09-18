import Navbar from "./components/Navbar.tsx"
import CustomForm from "./components/CustomForm.tsx";
import CustomFormModal from "./components/CustomFormModal";
import { useState } from "react";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="font-sans">
            {/* Navbar */}
            <Navbar/>

            {/* Hero */}
            <section className="h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-gradient-to-r from-pink-400 to-yellow-300">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg">
                    Dekorasi Ulang Tahun Impianmu ✨
                </h2>
                <p className="mt-4 text-base md:text-lg text-white max-w-xl">
                    Buat momen spesial lebih berkesan dengan dekorasi yang cantik dan profesional.
                </p>
                <button className="mt-6 px-5 py-3 bg-white text-pink-600 font-semibold rounded-lg shadow hover:bg-pink-100 transition">
                    Pesan Sekarang
                </button>
            </section>

            {/* Paket Harga */}
            <section id="paket" className="py-16 px-4 md:px-6 bg-gray-50">
                <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-800">Paket Dekorasi</h3>
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {[
                        {
                            title: "Paket Basic",
                            desc: "Dekorasi sederhana untuk acara kecil.",
                            price: "Rp 500.000",
                            img: "/img/basic.jpg"
                        },
                        {
                            title: "Paket Premium",
                            desc: "Dekorasi lengkap untuk pesta meriah.",
                            price: "Rp 1.500.000",
                            img: "/img/premium.jpg"
                        },
                        {
                            title: "Paket Eksklusif",
                            desc: "Dekorasi mewah untuk acara besar.",
                            price: "Rp 3.000.000",
                            img: "/img/eksklusif.jpg"
                        }
                    ].map((paket, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-lg shadow p-6 text-center hover:scale-105 transition"
                        >
                            <div className="w-full aspect-square mb-4 overflow-hidden rounded-lg">
                                <img
                                    src={paket.img}
                                    alt={paket.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h4 className="text-lg md:text-xl font-bold text-pink-600">{paket.title}</h4>
                            <p className="mt-2 text-gray-600">{paket.desc}</p>
                            <p className="mt-4 text-xl md:text-2xl font-bold">{paket.price}</p>
                            <button className="mt-6 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition">
                                Pesan
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimoni */}
            <section id="testimoni" className="py-16 px-4 md:px-6 bg-gray-50">
                <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
                    Apa Kata Mereka?
                </h3>
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {[
                        {
                            nama: "Aulia",
                            pesan: "Dekornya cantik banget, bikin acara ulang tahun anak jadi memorable!",
                            img: "https://randomuser.me/api/portraits/women/44.jpg"
                        },
                        {
                            nama: "Bima",
                            pesan: "Prosesnya cepat, hasil dekorasi rapi dan sesuai request. Recommended banget 👍",
                            img: "https://randomuser.me/api/portraits/men/32.jpg"
                        },
                        {
                            nama: "Clara",
                            pesan: "Harga sesuai kualitas, dekorasi mewah banget untuk acara keluarga. Pasti order lagi!",
                            img: "https://randomuser.me/api/portraits/women/68.jpg"
                        }
                    ].map((testi, i) => (
                        <div key={i} className="bg-white rounded-lg shadow p-6 flex flex-col items-center text-center hover:shadow-lg transition">
                            <img
                                src={testi.img}
                                alt={testi.nama}
                                className="w-20 h-20 rounded-full object-cover mb-4"
                            />
                            <p className="text-gray-600 italic">"{testi.pesan}"</p>
                            <h4 className="mt-4 font-bold text-pink-600">{testi.nama}</h4>
                        </div>
                    ))}
                </div>
            </section>


            {/* Custom Request */}
            <section id="custom" className="py-16 px-4 md:px-6 bg-white text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Custom Request</h3>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                    Punya ide dekorasi sendiri? Ceritakan ke kami dan wujudkan dekorasi impianmu!
                </p>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="mt-6 px-6 py-3 bg-yellow-400 text-gray-800 font-semibold rounded-lg shadow hover:bg-yellow-500 transition"
                >
                    Ajukan Request
                </button>

                {/* Modal Form */}
                <CustomFormModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                />
            </section>

            {/* Form Custom Request */}
            <CustomForm/>

            {/* Footer */}
            <footer id="contact" className="py-6 px-4 bg-gray-800 text-center text-white text-sm md:text-base">
                <p>© 2025 Floweysproject. All rights reserved.</p>
                <p className="mt-2">📞 0855-4907-1832 | 📧 flowysproject@gmail.com</p>
            </footer>
        </div>
    )
}

export default App
