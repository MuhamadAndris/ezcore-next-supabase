import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
    CardContent,
    CardFooter,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { formatNumber } from "@/lib/format"
import { Order } from "@/schemas/order.schema"
import { useState } from "react"
import { OrderCard } from "./order-card"

interface OrderDateGroupProps {
    date: string
    items: Order[]
    isSelected?: boolean
    onSelect?: (date: string | null) => void
}
export function OrderDateGroup({
    date,
    items,
    isSelected,
    onSelect,
}: OrderDateGroupProps) {
    const [selectedOrder, setSelectedOrder] = useState<Order["id"] | null>(null)

    const total = formatNumber(
        items.reduce((acc, current) => {
            return acc + current.totalAmount
        }, 0)
    )
    const totalBon = items.length
    const totalQty = items.reduce((acc, item) => {
        return acc + item.totalQty
    }, 0)
    const totalItem = items.reduce((acc, item) => {
        return acc + item.orderItems.length
    }, 0)

    const desc = [`${totalBon} bon`, `${totalItem} item`, `${totalQty} pcs`]
        .filter(Boolean)
        .join(" · ")

    return (
        <Card
            className={cn(
                "gap-0 p-0 rounded-none overflow-visible",
                isSelected && "mb-4 border-b"
            )}
        >
            <CardHeader
                className={cn(
                    "py-4 cursor-pointer hover:bg-muted rounded-none sticky top-[52.8px] z-10 bg-popover border-b"
                )}
                onClick={() => onSelect?.(isSelected ? null : date)}
            >
                <CardTitle>{date}</CardTitle>
                <CardDescription>{desc}</CardDescription>
                {!isSelected && (
                    <CardAction className="text-sm">Rp {total}</CardAction>
                )}
            </CardHeader>

            {/* Item */}
            {isSelected && (
                <CardContent className="p-0">
                    {items.map((i) => (
                        <OrderCard
                            order={i}
                            key={i.id}
                            isSelected={selectedOrder === i.id}
                            onSelect={setSelectedOrder}
                        />
                    ))}
                </CardContent>
            )}
            {isSelected && (
                <CardFooter className="bg-popover text-muted-foreground justify-between sticky bottom-0 z-10">
                    <span>Total: </span>
                    <span className="font-medium text-foreground">
                        Rp {total}
                    </span>
                </CardFooter>
            )}
        </Card>
    )
}
