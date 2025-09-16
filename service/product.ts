import { apiFetch } from "@/lib/api";

 export interface Product {
    id: number;
    name: string;
    description ? : string;
    price: number;
    stock: number;
    category  ?: string;
    createdAt ? : string;
    updatedAt ? : string;
 }

 export type ProductPayLoad = Omit<Product, "id" | "createdAt" | "updatedAt">;
//List product
 export const getProducts = async (): Promise<Product[]> => {
    const res = await apiFetch<{status: boolean; message: string; data: Product[]; meta?: any}>("/products");
    return res.data;
 }; 
 //detail product
 export const getProduct = async (id: number): Promise<Product[]> => {
    const res = await apiFetch<{status: boolean; message: string; data: Product[];}> (`/products/${id}`);
    return res.data;
 };
 //Create product
 export const createProduct =(data: ProductPayLoad) => 
    apiFetch<Product>("/products", {
        method: "POST",
        body: JSON.stringify(data),
    });

 //Update product
 export const updateProducts = (id: number, data: ProductPayLoad)=> {
    apiFetch<Product>(`/products/${id}`,{
        method: "PUT",
        body: JSON.stringify(data),
    });
 }

//Delete product
export const deleteProduct = (id: number) =>
    apiFetch<{message: string}>(`/products/${id}`,{
        method: "DELETE"
    });
