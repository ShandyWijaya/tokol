'use client';

import Modal from "@/components/modal";
import { TambahBarang } from "@/services/barang";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

export const FormBarang = () => {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [namaBarang, setNamaBarang] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [stok, setStok] = useState(0);
  const [harga, setHarga] = useState(0);
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!image) {
      toast("please select an image", {
        hideProgressBar: true,
        containerId: "uploadID",
        type: "error",
        autoClose: 3000,
      });
      return;
    }

    const formData = new FormData();
    formData.append("nama_barang", namaBarang);
    formData.append("deskripsi", deskripsi);
    formData.append("stok", stok.toString());
    formData.append("harga", harga.toString());
    formData.append("image", image);

    const response = await TambahBarang(formData);

    if (response.status) {
      toast(response.message, {
        hideProgressBar: true,
        containerId: "uploadID",
        type: "success",
        autoClose: 3000,
      });

      setIsOpen(false);
      router.refresh();
    } else {
      toast(response.message, {
        hideProgressBar: true,
        containerId: "uploadID",
        type: "error",
        autoClose: 3000,
      });
    }
  };

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="px-5 py-2 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700 transition"
      >
        + Tambah Barang
      </button>
        <ToastContainer containerId="uploadID"/>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Tambah Barang">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="nama_barang" className="text-sm font-semibold text-black">
              Nama Barang
            </label>
            <input
              value={namaBarang}
              onChange={(e) => setNamaBarang(e.target.value)}
              type="text"
              id="nama_barang"
              name="nama_barang"
              placeholder="Masukkan nama barang"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-black focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="deskripsi" className="text-sm font-semibold text-black">
              Deskripsi
            </label>
            <textarea
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              id="deskripsi"
              name="deskripsi"
              placeholder="Masukkan deskripsi barang"
              rows={3}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-black focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="stok" className="text-sm font-semibold text-black">
                Stok
              </label>
              <input
                type="number"
                id="stok"
                name="stok"
                placeholder="Masukkan stok"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-black focus:ring-blue-500"
                value={stok}
                onChange={(e) => setStok(Number(e.target.value))}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="harga" className="text-sm font-semibold text-black">
                Harga
              </label>
              <input
                type="number"
                id="harga"
                name="harga"
                placeholder="Masukkan harga"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-black focus:ring-blue-500"
                value={harga}
                onChange={(e) => setHarga(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="image" className="text-sm font-semibold text-black">
              Image
            </label>
            <input
              type="file"
              id="image"
              name="image"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-black focus:ring-blue-500"
              onChange={(e) =>
                setImage(e.target.files ? e.target.files[0] : null)
              }
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
            >
              Batal
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow"
            >
              Simpan
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};