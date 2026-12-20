import CartItem from "@/components/orders/order-new/cart-item"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Item as ItemType, ItemAction } from "@/types/cart"
import { IconPlus } from "@tabler/icons-react"
import { memo } from "react"

interface GridItemsProps {
    itemAction: ItemAction
    items: ItemType[]
    onAdd?: () => void
}

const GridItems = memo(({ itemAction, items, onAdd }: GridItemsProps) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Daftar Produk</CardTitle>
                <CardAction>
                    <Button aria-label="Tambah item" onClick={onAdd}>
                        <IconPlus />
                    </Button>
                </CardAction>
            </CardHeader>
            <CardContent className="space-y-2">
                {items.length > 0 ? (
                    items.map((i) => (
                        <CartItem
                            cartActions={itemAction}
                            key={i.product.id}
                            item={i}
                            className="hover:bg-muted/90"
                        />
                    ))
                ) : (
                    <p className="text-muted-foreground text-center">
                        Produk tidak ada
                    </p>
                )}
            </CardContent>
        </Card>
    )
})

GridItems.displayName = "GridItems"

export default GridItems
