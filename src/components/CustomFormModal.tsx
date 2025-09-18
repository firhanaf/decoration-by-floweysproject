import { useState, useEffect } from "react";

interface CustomFormModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CustomFormModal: React.FC<CustomFormModalProps> = ({ isOpen, onClose }) => {
    const [show, setShow] = useState(false);

    // Animasi masuk & keluar
    useEffect(() => {
        if (isOpen) {
            setShow(true);
        } else {
            const timer = setTimeout(() => setShow(false), 300); // delay biar animasi keluar jalan
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const [nama, setNama] = useState("");
    const [whatsapp, setWhatsapp] = useState("");
    const [deskripsi, setDeskripsi] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log({ nama, whatsapp, deskripsi });
        alert("Request kamu berhasil dikirim! 🎉");

        // reset form
        setNama("");
        setWhatsapp("");
        setDeskripsi("");

        // tutup modal
        onClose();
    };

    if (!isOpen && !show) return null;

    return (
        <div
            className={`fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 transition-opacity duration-300 ${
                isOpen ? "opacity-100" : "opacity-0"
            }`}
        >
            <div
                className={`bg-white w-full max-w-lg rounded-lg shadow-lg p-6 relative transform transition-all duration-300 ${
                    isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
            >
                {/* Tombol Close */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl"
                >
                    ✖
                </button>

                <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Form Custom Request
                </h3>

                <form onSubmit={handleSubmit}>
                    {/* Nama */}
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2 text-left">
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
                        <label className="block text-gray-700 font-semibold mb-2 text-left">
                            Nomor WhatsApp
                        </label>
                        <input
                            type="tel"
                            value={whatsapp}
                            onChange={(e) => setWhatsapp(e.target.value)}
                            placeholder="081234567890"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
                            required
                        />
                    </div>

                    {/* Deskripsi */}
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2 text-left">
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
                        className="w-full bg-pink-600 text-white font-semibold py-3 rounded-lg hover:bg-pink-700 transition"
                    >
                        Kirim Request
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CustomFormModal;
