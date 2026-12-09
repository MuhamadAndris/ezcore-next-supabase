import useProducts from "@/hooks/product/use-products"
import { useEffect, useState } from "react"

export default function useSearchProductDialog() {
    const { products, onSearch, isLoading } = useProducts()

    // Search state
    const [keyword, setKeyword] = useState("")

    useEffect(() => {
        const search = keyword.trim()

        if (!search) return

        const timeout = setTimeout(() => {
            onSearch(search)
        }, 800)

        return () => clearTimeout(timeout)
    }, [keyword, onSearch])

    // Selected product
    const [selected, setSelected] = useState<string | undefined>()

    useEffect(() => {
        const select = () => {
            setSelected(
                products.length > 0 ? String(products[0].id) : undefined
            )
        }

        select()
    }, [products])

    return {
        products,
        isLoading,

        selected,
        setSelected,

        keyword,
        setKeyword,
    }
}
