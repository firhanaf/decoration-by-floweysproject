import { useState } from "react";

const CustomForm = () => {
    const [nama, setNama] = useState("");
    const [whatsapp, setWhatsapp] = useState("");
    const [deskripsi, setDeskripsi] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        console.log({
            nama,
            whatsapp,
            deskripsi,
        })

        alert("Request kamu berhasil dikirim! 🎉");
        setNama("");
        setWhatsapp("");
        setDeskripsi("");
    };

    return (
        <section
        id="form-custom"
        className="py-16 px-4 md:px-6 bg-pink-50 flex flex-col items-center"
        >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
                Form Custom Request
            </h3>
            <form
            onSubmit={handleSubmit}
            className="mt-8 w-full max-w-lg bg-white p-6 rounded-lg shadow-md"
            >
                {/* Nama */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                        Nama
                    </label>
                    <input
                        type="text"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        placeholder="Masukkan nama kamu"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
                        required
                    />
                </div>

                {/* WhatsApp */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                        Nomor WhatsApp
                    </label>
                    <input
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="Contoh: 081234567890"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
                        required
                    />
                </div>

                {/* Deskripsi */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">
                        Deskripsi Dekorasi
                    </label>
                    <textarea
                        value={deskripsi}
                        onChange={(e) => setDeskripsi(e.target.value)}
                        placeholder="Ceritakan dekorasi yang kamu inginkan..."
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
                        rows={4}
                        required
                    />
                </div>

                {/* Tombol Submit */}
                <button
                    type="submit"
                    className="w-full bg-pink-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-pink-700 transition"
                >
                    Kirim Request
                </button>

            </form>
        </section>
    );
};

export default CustomForm





