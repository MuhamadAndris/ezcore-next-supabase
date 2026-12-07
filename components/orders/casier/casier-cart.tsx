import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemFooter,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"
import { devLog, formatNumber } from "@/lib/utils"
import { IconEdit, IconMinus, IconPlus, IconTrash } from "@tabler/icons-react"
import { memo } from "react"
import { Button } from "@/components/ui/button"
import { Product } from "@/schemas/product.schema"
import { ButtonGroup } from "@/components/ui/button-group"

type ProductItemProps = React.ComponentProps<typeof Item> & {
    item: {
        product: Product
        qty: number
    }
}

const CartItem = memo(({ item, ...props }: ProductItemProps) => {
    const product = item.product
    const qty = item.qty
    const subTotal = product.normalPrice * qty

    devLog("r cart item")
    const desc = [product.name, product.color, product.size]
        .filter(Boolean)
        .join(" ")

    const initial = product.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()

    return (
        <Item {...props} className=" bg-popover">
            <ItemMedia variant="image" className="">
                <div className="p-10 bg-muted rounded-sm">{initial}</div>
            </ItemMedia>
            <ItemContent className="gap-0 self-start">
                <ItemTitle>{desc}</ItemTitle>
                <ItemDescription>
                    Rp {formatNumber(product.normalPrice)} / pcs
                </ItemDescription>
            </ItemContent>
            <ItemActions className="gap-0 self-start">
                <Button variant="ghost" size="icon">
                    <IconEdit />
                </Button>
                <Button
                    variant="destructive"
                    size="icon"
                    className="bg-transparent! hover:bg-transparent!"
                >
                    <IconTrash />
                </Button>
            </ItemActions>
            <ItemFooter className="border-t border-t-border pt-2">
                <ButtonGroup className="gap-2 items-center">
                    <Button variant="ghost">
                        <IconPlus />
                    </Button>
                    <span>{formatNumber(qty)}</span>
                    <Button variant="ghost">
                        <IconMinus />
                    </Button>
                </ButtonGroup>
                <div>
                    <p className="text-xs text-muted-foreground text-right">
                        Subtotal
                    </p>
                    <p>Rp{formatNumber(subTotal)}</p>
                </div>
            </ItemFooter>
        </Item>
    )
})

CartItem.displayName = "CartItem-casier"

export default CartItem
