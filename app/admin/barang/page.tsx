import { URL_IMAGE } from "@/global";
import { GetBarang } from "@/services/barang";
import { FormBarang } from "./formbarang";
import DropBarangButton from "./dropbarang";
import UpdateBarang from "./updatebarang";

const BarangPage = async () => {
  const { data } = await GetBarang();
  console.log(data);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Kelola Barang</h1>

      <div className="overflow-x-auto rounded-lg border">
      <FormBarang />

        <table className="w-full border-collapse">
          <thead className="bg-black-100">
            <tr className="text-left">
              <th className="p-3 border">Nama Barang</th>
              <th className="p-3 border">Harga</th>
              <th className="p-3 border">Stok</th>
              <th className="p-3 border">Image</th>
              <th className="p-3 border">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {data && data.length > 0 ? (
              data.map((item) => (
                <tr key={item.id} className="hover:bg-blue-500">
                  <td className="p-3 border">{item.nama_barang}</td>
                  <td className="p-3 border">{item.harga}</td>
                  <td className="p-3 border">{item.stok}</td>
                  <td className="p-3 border">
                    <img
                      src={`${URL_IMAGE}/${item.image}`}
                      alt={item.nama_barang}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                  </td>
                  <td className="p-3 border flex gap-2">
  <UpdateBarang
    id={item.id}
    nama_barang={item.nama_barang}
    harga={item.harga}
    stok={item.stok}
  />

  <DropBarangButton barangId={item.id} />
</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BarangPage;
