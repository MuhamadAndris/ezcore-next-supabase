import { Product } from "@/schemas/product.schema"

export type Item = {
    product: Product
    qty: number
}

export type ItemAction = {
    addItem: (product: Product) => void
    deleteItem: (id: number) => void
    reduceQty: (id: number) => void
    addQty: (id: number) => void
    editPrice: (id: number, newPrice: number) => void
}
