"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ProductPayLoad } from "@/service/product"

export function ProductForm({
    form, setForm, errors, isSubmitting, onSubmit
}: {
    form: ProductPayLoad;
    setForm: (form: ProductPayLoad) => void;
    errors: Record<string, string>;
    isSubmitting: boolean;
    onSubmit: (e: React.FormEvent) => void;
}) {
    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <Label htmlFor="name">Nama Produk</Label>
                <Input id="name" value={form.name} onChange={(e)=> setForm({...form, name: e.target.value})}></Input>
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>
            <div>
                <Label htmlFor="description">Deskripsi Produk</Label>
                <Input id="description" value={form.description} onChange={(e)=> setForm({...form, description: e.target.value})}></Input>
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>
            <div>
                <Label htmlFor="price">harga Produk</Label>
                <Input id="price" value={form.price === 0 ? "" : form.price} onChange={(e)=> setForm({...form, price: Number(e.target.value)})}></Input>
                {/* {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>} */}
            </div>
            <div>
                <Label htmlFor="stock">Stok Produk</Label>
                <Input id="stock" type="number" value={form.stock ===0 ? "" : form.stock} onChange={(e)=> setForm({...form, stock: Number(e.target.value) || 0 })}></Input>
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            <Button type="submit" disabled ={isSubmitting}>
                {isSubmitting ? "Menyimpan..." : "Simpan"}
            </Button>
        </form>
    )
}