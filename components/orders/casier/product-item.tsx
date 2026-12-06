import {
    Item,
    ItemMedia,
    ItemContent,
    ItemTitle,
    ItemDescription,
} from "@/components/ui/item"
import { devLog, formatNumber } from "@/lib/utils"
import { Product } from "@/schemas/product.schema"
import { IconPhotoOff } from "@tabler/icons-react"
import { memo } from "react"

type ProductItemProps = React.ComponentProps<typeof Item> & {
    product: Product
}
const ProductItem = memo(
    ({ children, product, ...props }: ProductItemProps) => {
        devLog("r cart product item")

        const desc = [product.name, product.color, product.size]
            .filter(Boolean)
            .join(" ")

        return (
            <Item {...props}>
                <ItemMedia variant="image">
                    <IconPhotoOff className="text-muted" />
                </ItemMedia>
                <ItemContent>
                    <ItemTitle>{desc}</ItemTitle>
                    <ItemDescription>
                        Rp{formatNumber(product.normalPrice)}
                    </ItemDescription>
                </ItemContent>
                {children}
            </Item>
        )
    }
)

ProductItem.displayName = "ProductItem"

export default ProductItem
