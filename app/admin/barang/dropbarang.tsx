'use client'
import { useRouter } from 'next/navigation';
// import { confirmAlert } from "react-confirm-alert";
// import "react-confirm-alert/src/react-confirm-alert.css";
import { DropBarang } from '@/services/barang';


const DropBarangButton = ({barangId}: {barangId: number}) => {
    const router = useRouter()
    const handleDelete = async () => {
         const drop =await DropBarang(barangId);
         if(drop.status){
            alert(drop.message);
            router.refresh();
            } else {
                alert(drop.message);
            }
    }
    return (
        <div>
            <button onClick={() => handleDelete()} className="bg-red-500 text-white cursor-pointer hover:bg-red-700 px-2 py-1 rounded">
                Drop
            </button>
        </div>
    );
}
export default DropBarangButton
