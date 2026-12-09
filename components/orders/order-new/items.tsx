import { Product } from "@/schemas/product.schema"
import CartItem from "./casier-cart"

type Item = {
    product: Product
    qty: number
}

type CartAction = {
    deleteItem: (id: number) => void
    reduceQty: (id: number) => void
    addQty: (id: number) => void
    editPrice: (id: number, newPrice: number) => void
}

interface ItemProps {
    items: Item[]
    cartActions?: CartAction
    className?: string
}

export function Items({ items, cartActions, className }: ItemProps) {
    return (
        <div>
            <div className="px-5 py-3">
                <p className="text-muted-foreground">Daftar Item</p>
                <div className="space-y-2">
                    {items.map((item) => (
                        <CartItem
                            className={className}
                            cartActions={cartActions}
                            key={item.product.id}
                            item={item}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
