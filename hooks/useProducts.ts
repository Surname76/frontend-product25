"use client";

import { useEffect, useState } from "react";
import {
    getProducts,
    createProduct,
    updateProducts,
    deleteProduct,
    Product,
    ProductPayLoad
} from "@/service/product";

export function useProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (err) {
            console.error("Gagal mengambil data produk", err);
        } finally {
            setLoading(false);
        }
    };

    const addProduct = async (payload: ProductPayLoad) => {
        await createProduct(payload);
        await fetchData();
    };
    
    const editProduct = async (id: number, payload: ProductPayLoad) => {
        await updateProducts(id, payload);
        await fetchData();
    };

    const removeProduct = async (id: number) => {
        await deleteProduct(id);
        await fetchData();
    };

    useEffect(() => {
        fetchData();
    }, []);
    return {
        products,
        loading,
        addProduct,
        editProduct,
        removeProduct
    };
}