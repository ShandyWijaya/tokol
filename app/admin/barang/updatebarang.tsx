'use client'

import { useState } from 'react'
import { UpdateBarang as UpdateBarangService } from '@/services/barang'

type Props = {
    id: number
    nama_barang: string
    harga: number
    stok: number
}

const UpdateBarang = ({
    id,
    nama_barang,
    harga,
    stok
}: Props) => {

    const [namaBarang, setNamaBarang] = useState(nama_barang)
    const [hargaBarang, setHargaBarang] = useState(harga)
    const [stokBarang, setStokBarang] = useState(stok)

    const handleUpdate = async () => {
        const formData = new FormData()

        formData.append('nama_barang', namaBarang)
        formData.append('harga', hargaBarang.toString())
        formData.append('stok', stokBarang.toString())

        const result = await UpdateBarangService(id, formData)

        alert(result.message)
    }

    return (
        <button
            onClick={handleUpdate}
            className="bg-blue-500 text-white px-2 py-1 rounded"
        >
            Update
        </button>
    )
}

export default UpdateBarang