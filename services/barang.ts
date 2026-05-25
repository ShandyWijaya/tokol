import { BASE_API_URL } from "@/global"
import { getServerCookie } from "@/lib/server-cookie"
import { Barang } from "@/types/barang"
import axios from "axios"

type ResponseData = {
    status: boolean
    message: string
    data?: Barang[]
}
export const GetBarang = async (): Promise<ResponseData>=>{
    try{
        const token = await getServerCookie("token");
        const response = await axios.get(`${BASE_API_URL}/admin/getbarang`,{
            headers:{
                "Content-Type": "application/json",
                'authorization': `Bearer ${token}`
            }
        } )
        const data = response.data
        return {
            status: true,
            message: "Barang fetched successfully",
            data: data.data
        }
    } catch(error){
        return {
            status: false,
            message: "Failed to fetch barang",
        };  
    }
}
export const TambahBarang = async (formData: FormData): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");   
        const response = await axios.post(`${BASE_API_URL}/admin/insertbarang`, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
                'authorization': `Bearer ${token}`
            }
        });     
        const data = response.data;
        console.log("Response from server:", data);
        return {
            status: true,
            message: "Barang added successfully",
           
        };
    } catch (error) {
        console.error("Error adding barang:", error);
        return {
            status: false,
            message: "Failed to add barang",
        };
    }
}
export const DropBarang = async (id: number): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");

        const response = await axios.delete(
            `${BASE_API_URL}/admin/hapusbarang/${id}`,
            {
                headers: {
                    authorization: `Bearer ${token}`
                }
            }
        );

        return {
            status: true,
            message: response.data.message
        };

    } catch (error: any) {
        console.log(error.response?.data);

        return {
            status: false,
            message: error.response?.data?.message || "Failed to delete barang"
        };
    }
};
export const UpdateBarang = async (
    id: number,
    formData: FormData
): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token");

        const response = await axios.post(
            `${BASE_API_URL}/admin/updatebarang/${id}`,
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    authorization: `Bearer ${token}`
                }
            }
        );

        return {
            status: true,
            message: response.data.message
        };

    } catch (error: any) {
        console.log(error.response?.data);

        return {
            status: false,
            message: error.response?.data?.message || "Failed to update barang"
        };
    }
};