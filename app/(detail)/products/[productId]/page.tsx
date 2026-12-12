import type { Metadata } from "next"
import { cache } from "react"
import ProductNotFound from "@/app/(main)/products/product-not-found"
import ProductDetailContent from "@/components/products/product-detail-content"
import { createClient } from "@/lib/server"
import { devError } from "@/lib/utils"
import { productSchema } from "@/schemas/product.schema"

interface Props {
    params: Promise<{
        productId: string
    }>
}

const getProductById = cache(async (productId: string) => {
    const id = Number(productId)
    if (!Number.isInteger(id) || id < 0) return null

    try {
        const supabase = await createClient()
        const { data, error } = await supabase
            .from("products")
            .select(
                "id, sku, brand, name, color, size, normalPrice, category, subCategory"
            )
            .eq("isDeleted", false)
            .eq("id", id)
            .maybeSingle()

        if (!data) return null

        if (error) throw error

        return productSchema.parse(data)
    } catch (err) {
        devError(err)
        return null
    }
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { productId } = await params
    const product = await getProductById(productId)

    if (!product) {
        return {
            title: "Produk Tidak Ditemukan",
        }
    }

    const title = [product.brand, product.name, product.color, product.size]
        .filter(Boolean)
        .join(" ")

    return {
        title,
    }
}

export default async function ProductDetailPage({ params }: Props) {
    const { productId } = await params
    const product = await getProductById(productId)
    const numericId = Number(productId)

    if (!product) {
        return (
            <ProductNotFound
                productId={Number.isNaN(numericId) ? 0 : numericId}
            />
        )
    }

    return <ProductDetailContent product={product} />
}
