import {
    Item,
    ItemMedia,
    ItemContent,
    ItemTitle,
    ItemDescription,
    ItemActions,
} from "@/components/ui/item"
import { cn, devLog, generateInitial } from "@/lib/utils"
import { formatNumber } from "@/lib/format"
import { Product } from "@/schemas/product.schema"
import { memo } from "react"

type ProductItemProps = React.ComponentProps<typeof Item> & {
    product: Product
}
const ProductItem = memo(
    ({ children, product, className, ...props }: ProductItemProps) => {
        devLog("r cart product item")

        const desc = [product.name, product.color, product.size]
            .filter(Boolean)
            .join(" ")

        const initial = generateInitial(product.name)

        return (
            <Item {...props} className={cn("p-0 gap-1", className)}>
                <ItemMedia variant="image" className="mr-2">
                    <span className="p-2 w-full aspect-square text-center bg-gray-200/20 dark:bg-muted border rounded-sm border-border">
                        {initial}
                    </span>
                </ItemMedia>
                <ItemContent>
                    <ItemTitle className="text-sm">{desc}</ItemTitle>
                    <ItemDescription className="text-xs">
                        {product.sku}
                    </ItemDescription>
                </ItemContent>
                {!children && (
                    <ItemActions className="gap-1">
                        <span className="text-xs text-muted-foreground">
                            Rp
                        </span>
                        <span className="text-sm">
                            {formatNumber(product.normalPrice)}
                        </span>
                    </ItemActions>
                )}
                {children}
            </Item>
        )
    }
)

ProductItem.displayName = "ProductItem"

export default ProductItem
