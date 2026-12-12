import type { Metadata } from "next"
import DashboardProduct from "@/components/products/dashboard-products"
import TableProducts from "@/components/products/table-product/table-products"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import getProductsQuery from "@/lib/query/product"
import { createClient } from "@/lib/server"
import { devError } from "@/lib/utils"
import { Product } from "@/schemas/product.schema"

export const metadata: Metadata = {
    title: "Katalog Produk",
}

export default async function ProductsPage() {
    let initialProducts: Product[] = []
    let initialTotal = 0
    let hasError = false

    try {
        const supabase = await createClient()
        const result = await getProductsQuery(0, 13, {}, "", supabase)
        initialProducts = result.products
        initialTotal = result.count
    } catch (err) {
        devError(err)
        hasError = true
    }

    return (
        <div className="space-y-2 md:space-y-4 md:p-4">
            <Card className="pb-4!">
                <CardHeader>
                    <CardTitle
                        className="
                        text-2xl
                        md:text-4xl
                    "
                    >
                        Katalog Produk
                    </CardTitle>
                    <CardDescription className="text-sm md:text-md">
                        Kelola inventaris, harga, dan ketersedian produk
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <DashboardProduct />
                </CardContent>
            </Card>

            <TableProducts
                initialProducts={initialProducts}
                initialTotal={initialTotal}
                shouldFetchOnMount={hasError}
            />
        </div>
    )
}
