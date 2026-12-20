import { Product } from "@/schemas/product.schema"
import CartItem from "./cart-item"
import { ItemAction } from "@/types/cart"

type Item = {
    product: Product
    qty: number
}

interface ItemProps {
    items: Item[]
    cartActions?: ItemAction
    className?: string
}

export function Items({ items, cartActions, className }: ItemProps) {
    return (
        <div>
            <p className="text-muted-foreground mb-2">Daftar Item</p>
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
    )
}
