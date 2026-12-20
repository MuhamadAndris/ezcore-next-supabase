import { Product } from "@/schemas/product.schema"
import {
    Command,
    CommandEmpty,
    CommandInput,
    CommandItem,
    CommandList,
} from "../ui/command"
import { DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import useProducts from "@/hooks/product/use-products"
import ProductItem from "../orders/order-new/product-item"
import { useEffect, useState } from "react"

interface SelectProductProps {
    onSelect?: (product: Product) => void
}

export default function SelectProduct({ onSelect }: SelectProductProps) {
    const { products, onSearch } = useProducts()
    const [keyword, setKeyword] = useState("")
    const [selected, setSelected] = useState<string | undefined>(undefined)

    const handleSelect = (id: string) => {
        const productId = Number(id)
        const product = products.find((p) => p.id === productId)
        if (!product) return

        onSelect?.(product)
    }

    // effect for search product
    useEffect(() => {
        const search = keyword.trim()
        if (!search) return

        const timeout = setTimeout(() => {
            onSearch(search)
        }, 500)

        return () => clearTimeout(timeout)
    }, [keyword, onSearch])

    // effect for select first product
    useEffect(() => {
        const select = () => {
            setSelected(
                products.length > 0 ? String(products[0].id) : undefined
            )
        }

        select()
    }, [products, setSelected])

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Cari Produk</DialogTitle>
            </DialogHeader>
            <Command
                shouldFilter={false}
                value={selected}
                onValueChange={setSelected}
            >
                <CommandInput
                    placeholder="Cari produk..."
                    value={keyword}
                    onValueChange={setKeyword}
                />
                <CommandList>
                    <CommandEmpty>Produk tidak ditemukan!</CommandEmpty>
                    {products.map((product) => (
                        <CommandItem
                            key={product.id}
                            value={String(product.id)}
                            onSelect={handleSelect}
                        >
                            <ProductItem key={product.id} product={product} />
                        </CommandItem>
                    ))}
                </CommandList>
            </Command>
        </DialogContent>
    )
}
