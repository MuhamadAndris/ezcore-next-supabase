import { Card, CardHeader } from "@/components/ui/card"
import { Order } from "@/schemas/order.schema"
import { cn } from "@/lib/utils"
import {
    Item,
    ItemMedia,
    ItemContent,
    ItemTitle,
    ItemDescription,
    ItemActions,
} from "@/components/ui/item"
import { formatNumber } from "@/lib/format"
import { IconChevronDown } from "@tabler/icons-react"
import { OrderProductList } from "./order-product-list"

interface OrderCardProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onSelect"
> {
    order: Order
    onSelect: (orderId: Order["id"] | null) => void
    isSelected: boolean
}
export function OrderCard({
    order,
    onSelect,
    isSelected,
    ...props
}: OrderCardProps) {
    return (
        <div {...props}>
            <Card
                className={cn(
                    "p-0 gap-0 rounded-none ring-0 border-b",
                    isSelected && "bg-muted/45"
                )}
            >
                <CardHeader
                    className={cn(
                        "p-0 cursor-pointer hover:bg-muted rounded-none pl-3"
                    )}
                    onClick={() => onSelect(isSelected ? null : order.id)}
                >
                    <OrderCardHeader isOpen={isSelected} order={order} />
                </CardHeader>
                {isSelected && <OrderProductList order={order} />}
            </Card>
        </div>
    )
}

interface OrderCardHeaderProps extends React.ComponentProps<"div"> {
    order: Order
    isOpen: boolean
}
export function OrderCardHeader({
    isOpen,
    order,
    ...props
}: OrderCardHeaderProps) {
    const desc = [
        order.users.name,
        `${order.orderItems.length} item`,
        `${order.totalQty} pcs`,
    ]
        .filter(Boolean)
        .join(" · ")
    return (
        <Item {...props} className="">
            <ItemMedia variant="icon">
                <IconChevronDown
                    className={cn(
                        "text-muted-foreground transition-all",
                        isOpen && "rotate-180"
                    )}
                />
            </ItemMedia>
            <ItemContent className="gap-0">
                <ItemTitle>{order.id}</ItemTitle>
                <ItemDescription>{desc}</ItemDescription>
            </ItemContent>
            <ItemActions className="gap-1">
                <span className="text-muted-foreground">Rp</span>
                <span className="text-muted-foreground">
                    {formatNumber(order.totalAmount)}
                </span>
            </ItemActions>
        </Item>
    )
}
