import { Item, ItemActions } from "@/components/ui/item"
import { devLog } from "@/lib/utils"
import { IconMinus, IconPlus } from "@tabler/icons-react"
import { memo } from "react"
import ProductItem from "./product-item"
import { Button } from "@/components/ui/button"
import { Product } from "@/schemas/product.schema"

type ProductItemProps = React.ComponentProps<typeof Item> & {
    product: Product
}

const CartItem = memo(({ product, ...props }: ProductItemProps) => {
    devLog("r cart item")
    return (
        <ProductItem product={product} {...props}>
            <ItemActions className="gap-3">
                <Button variant="outline" size="icon">
                    <IconMinus />
                </Button>
                <span className="font-bold">10</span>
                <Button variant="outline" size="icon">
                    <IconPlus />
                </Button>
            </ItemActions>
        </ProductItem>
    )
})

CartItem.displayName = "CartItem-casier"

export default CartItem
