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
        }, 500)

        return () => clearTimeout(timeout)
    }, [keyword, onSearch])

    return {
        products,
        isLoading,

        keyword,
        setKeyword,
    }
}
