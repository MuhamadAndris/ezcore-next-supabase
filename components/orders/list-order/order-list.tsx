import { IconChevronDown, IconLuggage } from "@tabler/icons-react"
import { Card, CardContent, CardHeader } from "../../ui/card"
import {
    Item,
    ItemMedia,
    ItemContent,
    ItemTitle,
    ItemDescription,
    ItemActions,
} from "../../ui/item"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/client"
import { cn, devError, formatDate, formatNumber } from "@/lib/utils"
import { Order, OrderItem, orderSchema } from "@/schemas/order.schema"

export default function OrderHistory() {
    const [orders, setOrders] = useState<Record<string, Order[]>>({})

    useEffect(() => {
        const fetchOrder = async () => {
            const supabase = createClient()

            try {
                const { data, error } = await supabase
                    .from("orders")
                    .select(
                        `
                        id, paymentProof, totalQty, subTotal, createdAt, purchasedAt,
                        users (id, name),
                        orderItems(
                            productId, name, color, size, normalPrice, qty
                        )
                    `
                    )
                    .order("createdAt", { ascending: false })

                if (error) throw error

                const parsed = orderSchema.array().parse(data)

                const groupedOrders = parsed.reduce<Record<string, Order[]>>(
                    (acc, order) => {
                        const date = formatDate(order.purchasedAt)

                        if (!acc[date]) {
                            acc[date] = []
                        }

                        acc[date].push(order)

                        return acc
                    },
                    {}
                )

                setOrders(groupedOrders)
            } catch (err) {
                devError(err)
            }
        }
        fetchOrder()
    }, [])
    return (
        <div className="space-y-5">
            {Object.entries(orders).map(([date, items]) => (
                <OrderDateGroup key={date} date={date} items={items} />
            ))}
        </div>
    )
}

interface OrderDateGroupProps {
    date: string
    items: Order[]
}
export function OrderDateGroup({ date, items }: OrderDateGroupProps) {
    const total = items.reduce((acc, current) => {
        return acc + current.subTotal
    }, 0)
    const totalBon = items.length
    const totalItem = items.reduce((acc, item) => {
        return acc + item.totalQty
    }, 0)

    return (
        <div>
            <p className="flex justify-between mb-2">
                <span className="font-medium">{date}</span>
                <span className="text-muted-foreground text-sm">
                    {totalBon} bon · {totalItem} item · Rp {formatNumber(total)}
                </span>
            </p>

            {/* Item */}
            <div className="space-y-2">
                {items.map((i) => (
                    <OrderCard order={i} key={i.id} />
                ))}
            </div>
        </div>
    )
}

export function OrderCard({ order }: { order: Order }) {
    const [showItem, setShowItem] = useState(false)
    return (
        <div className="space-y-2">
            <Card className="p-0 gap-0">
                <CardHeader
                    className="p-0 cursor-pointer"
                    onClick={() => setShowItem((prev) => !prev)}
                >
                    <OrderCardHeader isOpen={showItem} order={order} />
                </CardHeader>
                {showItem && <OrderProductList items={order.orderItems} />}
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
    return (
        <Item {...props}>
            <ItemMedia variant="icon">
                <IconChevronDown
                    className={cn(
                        "text-muted-foreground transition-all",
                        isOpen && "rotate-180"
                    )}
                />
            </ItemMedia>
            <ItemContent className="gap-0">
                <ItemTitle>BON: {order.id}</ItemTitle>
                <ItemDescription>{order.users.name}</ItemDescription>
            </ItemContent>
            <ItemActions className="gap-1">
                <span className="text-muted-foreground text-xs">Rp</span>
                <span className="font-semibold">
                    {formatNumber(order.subTotal)}
                </span>
                <span className="text-muted-foreground text-xs">
                    /{order.totalQty}
                </span>
            </ItemActions>
        </Item>
    )
}

export function OrderProductList({ items }: { items: OrderItem[] }) {
    return (
        <CardContent className="p-0">
            {items.map((i) => (
                <OrderProductItem key={i.productId} item={i} />
            ))}
        </CardContent>
    )
}

export function OrderProductItem({ item }: { item: OrderItem }) {
    const desc = [item.name, item.color, item.size].filter(Boolean).join(" ")

    return (
        <Item className="gap-0 hover:bg-accent/60 rounded-none border-t-accent pl-7">
            <ItemMedia variant="image">
                <IconLuggage />
            </ItemMedia>
            <ItemContent className="gap-0">
                <ItemTitle className="text-xs">{desc}</ItemTitle>
                <ItemDescription className="text-xs">
                    Rp. {formatNumber(item.normalPrice)} / {item.qty} item
                </ItemDescription>
            </ItemContent>
        </Item>
    )
}
